
// Import Express
const express = require("express");
const path = require("path");

// Create the Express application
const app = express();

// Use the port provided by Render or default to 3000
const PORT = process.env.PORT || 3000;

// Environment variable
const GREETING = process.env.GREETING || "Welcome to My Personal Dashboard!";

// Middleware: Parse incoming JSON requests
app.use(express.json());

// Middleware: Log incoming requests
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Serve frontend files from public folder
app.use(express.static(path.join(__dirname, "public")));

// Dashboard items (initial sample data)
let items = [
    {
        id: 1,
        title: "Complete INFO 350 Capstone",
        category: "School",
        completed: false
    },
    {
        id: 2,
        title: "Review Express.js",
        category: "Programming",
        completed: true
    },
    {
        id: 3,
        title: "Prepare for deployment",
        category: "Project",
        completed: false
    }
];

// GET endpoint: Return all dashboard items
app.get("/api/items", (req, res) => {
    res.json({
        success: true,
        greeting: GREETING,
        count: items.length,
        items: items
    });
});

// POST endpoint: Add a new dashboard item
app.post("/api/items", (req, res) => {
    const { title, category } = req.body;

    // Validate incoming data
    if (!title || !category) {
        return res.status(400).json({
            success: false,
            message: "Please provide both a title and category."
        });
    }

    const newItem = {
        id: Date.now(),
        title: title,
        category: category,
        completed: false
    };

    items.push(newItem);

    res.status(201).json({
        success: true,
        message: "Item added successfully!",
        item: newItem
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(GREETING);
});
