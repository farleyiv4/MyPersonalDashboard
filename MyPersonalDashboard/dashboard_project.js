
// API endpoint
const API_URL = "/api/items";

// Get HTML elements
const itemsList = document.getElementById("itemsList");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const itemForm = document.getElementById("itemForm");

// Load dashboard data from Express
async function loadItems() {
    loading.textContent = "Loading dashboard items...";
    loading.style.display = "block";
    error.textContent = "";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load dashboard data.");
        }

        const data = await response.json();

        // Display environment variable greeting
        document.getElementById("greeting").textContent = data.greeting;

        // Display dashboard items
        displayItems(data.items);

    } catch (err) {
        error.textContent = "Something went wrong: " + err.message;
    } finally {
        loading.style.display = "none";
    }
}

// Display dashboard items
function displayItems(items) {
    itemsList.innerHTML = "";

    let completed = items.filter(item => item.completed).length;

    document.getElementById("totalTasks").textContent = items.length;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("remainingTasks").textContent =
        items.length - completed;

    if (items.length === 0) {
        itemsList.textContent = "No dashboard items yet.";
        return;
    }

    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "item-card";

        if (item.completed) {
            card.classList.add("completed");
        }

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = item.title;

        const category = document.createElement("p");
        category.textContent = "Category: " + item.category;

        const status = document.createElement("p");
        status.textContent = item.completed ? "Completed" : "In Progress";

        details.append(title, category, status);
        card.appendChild(details);
        itemsList.appendChild(card);
    });
}

// Submit a new item to the Express POST endpoint
itemForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const title = document.getElementById("itemTitle").value.trim();
    const category = document.getElementById("itemCategory").value.trim();
    const formMessage = document.getElementById("formMessage");

    if (!title || !category) {
        formMessage.textContent = "Please complete both fields.";
        return;
    }

    const submitButton = itemForm.querySelector("button");
    submitButton.disabled = true;
    submitButton.textContent = "Adding...";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                category: category
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to add item.");
        }

        formMessage.textContent = "Item added successfully!";
        itemForm.reset();

        await loadItems();

    } catch (err) {
        formMessage.textContent = "Error: " + err.message;
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Add Item";
    }
});

// Load data when the page opens
loadItems();
