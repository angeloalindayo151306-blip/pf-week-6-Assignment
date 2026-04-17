// Get HTML elements
const loadBtn = document.getElementById("loadBtn");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const usersContainer = document.getElementById("usersContainer");

// State variable
let users = [];

// Fetch users from API
async function fetchUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    // Handle HTTP errors properly
    if (!response.ok) {
        throw new Error("Network response was not ok");
    }

    const data = await response.json();
    return data;
}

const refreshBtn = document.getElementById("refreshBtn");

refreshBtn.addEventListener("click", async () => {
    loadBtn.click(); // reuse existing logic
});

// Create one user card
function createUserCard(user) {
    const card = document.createElement("div");
    card.className = "user-card";

    card.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
    `;

    return card;
}

// Render all users
function renderUsers(userList) {
    usersContainer.innerHTML = "";

    userList.forEach(user => {
        const card = createUserCard(user);
        usersContainer.appendChild(card);
    });
}

// Button click handler
loadBtn.addEventListener("click", async () => {

    // Reset UI
    errorDiv.classList.add("hidden");
    usersContainer.innerHTML = "";

    // Show loading
    loadingDiv.classList.remove("hidden");
    loadBtn.disabled = true;
    loadBtn.textContent = "Loading...";

    try {
        users = await fetchUsers();
        renderUsers(users);

        loadBtn.textContent = "Reload Users";

    } catch (error) {
        errorDiv.textContent = "Error: Could not load users. Please try again.";
        errorDiv.classList.remove("hidden");
        console.log("Error:", error);

    } finally {
        loadingDiv.classList.add("hidden");
        loadBtn.disabled = false;
    }
});