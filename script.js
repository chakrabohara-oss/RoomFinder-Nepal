
// Sample Room Information
const defaultRooms = [

    {
        id: 1,
        title: "Bright Single Room",
        type: "Single Room",
        location: "Kathmandu",
        area: "Baneshwor",
        price: 8500,
        description: "Clean and comfortable room near colleges and public transport.",
        facilities: "Wi-Fi, Water, Shared kitchen",
        size: "Single room",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
        landlord: "landlord@gmail.com",
        phone: "9800000001"
    },

    {
        id: 2,
        title: "Cozy 1BHK Apartment",
        type: "1BHK",
        location: "Lalitpur",
        area: "Patan",
        price: 16000,
        description: "A peaceful apartment with a bedroom, kitchen and private bathroom.",
        facilities: "Water, Kitchen, Bathroom",
        size: "1 bedroom",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
        landlord: "landlord@gmail.com",
        phone: "9800000002"
    },

    {
        id: 3,
        title: "Shared 2BHK Flat",
        type: "2BHK",
        location: "Bhaktapur",
        area: "Suryabinayak",
        price: 22000,
        description: "Spacious shared apartment in a quiet residential neighbourhood.",
        facilities: "Wi-Fi, Parking, Water",
        size: "2 bedrooms",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
        landlord: "landlord@gmail.com",
        phone: "9800000003"
    },

    {
        id: 4,
        title: "Modern Studio Room",
        type: "Single Room",
        location: "Kathmandu",
        area: "Kalimati",
        price: 10000,
        description: "Furnished studio-style room with good natural light.",
        facilities: "Bed, Wi-Fi, Water",
        size: "Studio",
        image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=900&q=80",
        landlord: "landlord@gmail.com",
        phone: "9800000004"
    },

    {
        id: 5,
        title: "Family 3BHK Apartment",
        type: "3BHK",
        location: "Lalitpur",
        area: "Imadol",
        price: 38000,
        description: "Large apartment suitable for a family or group of students.",
        facilities: "3 bedrooms, Balcony, Parking",
        size: "3 bedrooms",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
        landlord: "landlord@gmail.com",
        phone: "9800000005"
    },

    {
        id: 6,
        title: "Affordable 1BHK Room",
        type: "1BHK",
        location: "Bhaktapur",
        area: "Thimi",
        price: 14000,
        description: "Budget-friendly private apartment with a separate kitchen.",
        facilities: "Kitchen, Bathroom, Water",
        size: "1 bedroom",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80",
        landlord: "landlord@gmail.com",
        phone: "9800000006"
    }

];


// Global Variables
let rooms = JSON.parse(localStorage.getItem("rfRooms")) || defaultRooms;

let currentUser = JSON.parse(sessionStorage.getItem("rfUser")) || null;

let authMode = "login";

let nextId = Math.max(...rooms.map(r => r.id), 0) + 1;


// Save Rooms in LocalStorage
function saveRooms() {

    localStorage.setItem("rfRooms", JSON.stringify(rooms));

}


// Mobile Navigation Menu
function toggleMenu() {

    document.querySelector(".nav-links").classList.toggle("open");

}


// Update Navigation According to Login
function updateNavigation() {

    const nav = document.getElementById("navActions");

    if (currentUser) {

        nav.innerHTML = `
            <span>Hi, ${safe(currentUser.name)}</span>

            ${currentUser.role === "landlord"
                ? '<button class="btn light" onclick="openAddRoom()">+ Add Room</button>'
                : '<button class="btn light" onclick="showSavedRooms()">Saved</button>'
            }

            <button class="btn primary" onclick="logout()">Logout</button>
        `;

    } else {

        nav.innerHTML = `
            <button class="btn light" onclick="openAuth('login')">Login</button>
            <button class="btn primary" onclick="openAuth('register')">Register</button>
        `;

    }

}


// Display Room Listings
function renderRooms() {

    const loc = document.getElementById("locationFilter").value;

    const type = document.getElementById("typeFilter").value;

    const max = Number(document.getElementById("priceFilter").value) || Infinity;

    const list = rooms.filter(r =>
        (!loc || r.location === loc) &&
        (!type || r.type === type) &&
        r.price <= max
    );

    document.getElementById("resultCount").textContent =
        `${list.length} room${list.length === 1 ? "" : "s"} available`;

    document.getElementById("emptyState").hidden = list.length > 0;

    document.getElementById("roomGrid").innerHTML =
        list.map(cardHTML).join("");

}


// Create Individual Room Cards
function cardHTML(r) {

    const saved = getSaved().includes(r.id);

    return `

        <article class="room-card">

            <div class="room-photo">

                <img src="${r.image}"
                     alt="${safe(r.title)}"
                     onerror="this.src='https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80'">

                <span class="tag">${safe(r.type)}</span>

            </div>

            <div class="room-body">

                <h3>${safe(r.title)}</h3>

                <div class="location">
                    ⌖ ${safe(r.area)}, ${safe(r.location)}
                </div>

                <div class="price">
                    Rs. ${Number(r.price).toLocaleString("en-IN")}
                    <small> / month</small>
                </div>

                <p class="description">
                    ${safe(r.description)}
                </p>

                <div class="meta">
                    ⌂ ${safe(r.size)}
                    ·
                    ✓ ${safe(r.facilities.split(",")[0])}
                </div>

                <div class="card-actions">

                    <button class="btn primary"
                        onclick="showDetails(${r.id})">
                        View Details
                    </button>

                    ${currentUser?.role === "student"
                        ? `<button class="btn save"
                            onclick="toggleSaved(${r.id})">
                            ${saved ? "♥" : "♡"}
                           </button>`
                        : ""
                    }

                    ${currentUser?.role === "landlord" &&
                    r.landlord === currentUser.email
                        ? `<button class="btn save"
                            onclick="deleteRoom(${r.id})">
                            ×
                           </button>`
                        : ""
                    }

                </div>

            </div>

        </article>

    `;

}


// Reset All Filters
function resetFilters() {

    document.getElementById("locationFilter").value = "";

    document.getElementById("typeFilter").value = "";

    document.getElementById("priceFilter").value = "";

    renderRooms();

}


// Get Saved Rooms
function getSaved() {

    return currentUser
        ? JSON.parse(localStorage.getItem("saved_" + currentUser.email) || "[]")
        : [];

}


// Save or Remove Favourite Room
function toggleSaved(id) {

    let saved = getSaved();

    if (saved.includes(id)) {

        saved = saved.filter(x => x !== id);

    } else {

        saved.push(id);

    }

    localStorage.setItem(
        "saved_" + currentUser.email,
        JSON.stringify(saved)
    );

    renderRooms();

    toast(
        saved.includes(id)
            ? "Room saved"
            : "Room removed from saved rooms"
    );

}


// Display Saved Rooms
function showSavedRooms() {

    const saved = getSaved();

    const list = rooms.filter(r => saved.includes(r.id));

    document.getElementById("roomGrid").innerHTML =
        list.map(cardHTML).join("");

    document.getElementById("resultCount").textContent =
        `${list.length} saved rooms`;

    document.getElementById("emptyState").hidden = list.length > 0;

    document.getElementById("emptyState").textContent =
        "You have not saved any rooms yet.";

    document.getElementById("listings").scrollIntoView({
        behavior: "smooth"
    });

}


// View Room Details
function showDetails(id) {

    const r = rooms.find(x => x.id === id);

    if (!r) return;

    document.getElementById("detailContent").innerHTML = `

        <img class="detail-image"
             src="${r.image}"
             alt="${safe(r.title)}">

        <span class="eyebrow">
            ${safe(r.type)} · ${safe(r.location)}
        </span>

        <h2>${safe(r.title)}</h2>

        <p>⌖ ${safe(r.area)}, ${safe(r.location)}</p>

        <div class="detail-price">
            Rs. ${Number(r.price).toLocaleString("en-IN")} / month
        </div>

        <p>${safe(r.description)}</p>

        <div class="detail-list">

            <span><b>Type:</b> ${safe(r.type)}</span>

            <span><b>Size:</b> ${safe(r.size)}</span>

            <span><b>Facilities:</b> ${safe(r.facilities)}</span>

            <span><b>Location:</b> ${safe(r.location)}</span>

        </div>

        <p>
            <b>Landlord:</b> ${safe(r.landlord)}
            <br>
            <b>Contact:</b> ${safe(r.phone)}
        </p>

        <button class="btn primary full"
            onclick="contactLandlord('${safe(r.phone)}')">
            Contact Landlord
        </button>

    `;

    document.getElementById("detailModal").classList.add("show");

}


// Close Room Details
function closeDetail() {

    document.getElementById("detailModal").classList.remove("show");

}


// Close Details When Clicking Outside
function detailBackdropClose(e) {

    if (e.target.id === "detailModal") {

        closeDetail();

    }

}


// Contact Landlord
function contactLandlord(phone) {

    if (!currentUser) {

        closeDetail();

        openAuth("login");

        toast("Please login to contact the landlord");

    } else {

        toast("Contact the landlord at " + phone);

    }

}


// Open Login or Register
function openAuth(mode) {

    authMode = mode;

    document.getElementById("authForm").reset();

    document.getElementById("authError").textContent = "";

    authView();

    document.getElementById("authModal").classList.add("show");

}


// Close Login Modal
function closeModal() {

    document.getElementById("authModal").classList.remove("show");

}


// Close Modal When Clicking Outside
function backdropClose(e) {

    if (e.target.id === "authModal") {

        closeModal();

    }

}


// Switch Between Login and Register
function switchAuthMode(mode) {

    authMode = mode;

    document.getElementById("authError").textContent = "";

    authView();

}


// Change Login/Register Form
function authView() {

    const reg = authMode === "register";

    document.getElementById("authTitle").textContent =
        reg ? "Create an account" : "Login";

    document.getElementById("authSubtitle").textContent =
        reg
            ? "Register to start using RoomFinder."
            : "Sign in to continue to your account.";

    document.getElementById("nameGroup").hidden = !reg;

    document.getElementById("roleGroup").hidden = !reg;

    document.getElementById("fullName").required = reg;

    document.getElementById("authSubmit").textContent =
        reg ? "Register" : "Login";

    document.getElementById("switchAuth").innerHTML = reg
        ? `Already have an account?
           <a href="#" onclick="switchAuthMode('login');return false;">
           Login</a>`
        : `Don't have an account?
           <a href="#" onclick="switchAuthMode('register');return false;">
           Register</a>`;

}


// Handle Login and Registration
function handleAuth(e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();

    const password = document.getElementById("password").value;

    const error = document.getElementById("authError");

    let users = JSON.parse(localStorage.getItem("rfUsers") || "[]");


    // Registration
    if (authMode === "register") {

        const name = document.getElementById("fullName").value.trim();

        const role = document.getElementById("role").value;

        if (users.some(u => u.email === email)) {

            error.textContent = "This email is already registered.";

            return;

        }

        users.push({
            name: name,
            email: email,
            password: password,
            role: role
        });

        localStorage.setItem("rfUsers", JSON.stringify(users));

        loginUser({
            name: name,
            email: email,
            role: role
        });

        return;

    }


    // Demo Login Accounts
    const demos = [

        {
            name: "Demo Student",
            email: "customer@gmail.com",
            password: "customer123",
            role: "student"
        },

        {
            name: "Demo Landlord",
            email: "landlord@gmail.com",
            password: "landlord123",
            role: "landlord"
        }

    ];


    // Check Login Information
    const user = [...demos, ...users].find(u =>
        u.email === email && u.password === password
    );

    if (!user) {

        error.textContent = "Incorrect email or password.";

        return;

    }

    loginUser({
        name: user.name,
        email: user.email,
        role: user.role
    });

}


// Login Successful
function loginUser(user) {

    currentUser = user;

    sessionStorage.setItem("rfUser", JSON.stringify(user));

    closeModal();

    updateNavigation();

    renderRooms();

    toast("Welcome, " + user.name + "!");

}


// Logout
function logout() {

    currentUser = null;

    sessionStorage.removeItem("rfUser");

    updateNavigation();

    renderRooms();

    toast("You have logged out");

}


// Open Add Room Form
function openAddRoom() {

    if (!currentUser || currentUser.role !== "landlord") {

        toast("Please login as a landlord");

        return;

    }

    document.getElementById("detailContent").innerHTML = `

        <span class="eyebrow">LANDLORD DASHBOARD</span>

        <h2>Add a room listing</h2>

        <form onsubmit="addRoom(event)">

            <div class="form-group">
                <label>Room Title</label>
                <input id="newTitle" required
                    placeholder="Comfortable 1BHK">
            </div>

            <div class="form-group">
                <label>Room Type</label>
                <select id="newType">
                    <option>Single Room</option>
                    <option>1BHK</option>
                    <option>2BHK</option>
                    <option>3BHK</option>
                </select>
            </div>

            <div class="form-group">
                <label>Location</label>
                <select id="newLocation">
                    <option>Kathmandu</option>
                    <option>Bhaktapur</option>
                    <option>Lalitpur</option>
                </select>
            </div>

            <div class="form-group">
                <label>Area</label>
                <input id="newArea" required placeholder="Baneshwor">
            </div>

            <div class="form-group">
                <label>Monthly Rent (Rs.)</label>
                <input id="newPrice" type="number" min="1000" required>
            </div>

            <div class="form-group">
                <label>Description</label>
                <input id="newDescription" required>
            </div>

            <div class="form-group">
                <label>Facilities</label>
                <input id="newFacilities" required
                    placeholder="Wi-Fi, Water, Kitchen">
            </div>

            <div class="form-group">
                <label>Photo URL (Optional)</label>
                <input id="newImage" type="url">
            </div>

            <div class="form-group">
                <label>Contact Number</label>
                <input id="newPhone" required placeholder="98XXXXXXXX">
            </div>

            <button class="btn primary full" type="submit">
                Publish Room
            </button>

        </form>

    `;

    document.getElementById("detailModal").classList.add("show");

}


// Add New Room
function addRoom(e) {

    e.preventDefault();

    rooms.push({

        id: nextId++,

        title: document.getElementById("newTitle").value.trim(),

        type: document.getElementById("newType").value,

        location: document.getElementById("newLocation").value,

        area: document.getElementById("newArea").value.trim(),

        price: Number(document.getElementById("newPrice").value),

        description: document.getElementById("newDescription").value.trim(),

        facilities: document.getElementById("newFacilities").value.trim(),

        size: document.getElementById("newType").value,

        image: document.getElementById("newImage").value ||
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",

        landlord: currentUser.email,

        phone: document.getElementById("newPhone").value.trim()

    });

    saveRooms();

    closeDetail();

    renderRooms();

    toast("Your room listing has been published");

}


// Delete Room Listing
function deleteRoom(id) {

    if (!confirm("Delete this room listing?")) {

        return;

    }

    rooms = rooms.filter(r => r.id !== id);

    saveRooms();

    renderRooms();

    toast("Room listing deleted");

}


// Basic HTML Text Protection
function safe(s) {

    return String(s).replace(/[&<>"']/g, c => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    }[c]));

}


// Display Notification
function toast(msg) {

    const el = document.getElementById("toast");

    el.textContent = msg;

    el.classList.add("show");

    setTimeout(() => {

        el.classList.remove("show");

    }, 2500);

}


// Start Application
updateNavigation();

renderRooms();
