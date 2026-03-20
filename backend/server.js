const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const app = express();
const DATA_FILE = path.join(__dirname, "data.json");
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

let users = [];
let donations = [];
let requests = [];

function loadData() {
    try {
        if (fs.existsSync(DATA_FILE)) {
            const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
            users = data.users || [];
            donations = data.donations || [];
            requests = data.requests || [];
            console.log("Data loaded from data.json");
        }
        
        // Seed default admin if no users exist or admin @ email is missing
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;
        
        if (!adminEmail || !adminPassword) {
            console.warn("⚠️ WARNING: ADMIN_EMAIL or ADMIN_PASSWORD not set in .env. Admin seeding skipped.");
        } else if (!users.find(u => u.email === adminEmail)) {
            users.push({
                fullName: "System Administrator",
                email: adminEmail,
                password: adminPassword,
                role: "admin",
                matricNumber: "000000",
                faculty: "Administration",
                department: "System Control"
            });
            saveData();
            console.log("Default admin account seeded.");
        }
    } catch (error) {
        console.error("Error loading data:", error);
    }
}

// Admin-only endpoints/logic (simplified for mock backend)
app.delete("/admin/users/:email", (req, res) => {
    const { email } = req.params;
    users = users.filter(u => u.email !== email);
    // Also cleanup their donations and requests if needed
    donations = donations.filter(d => d.userEmail !== email);
    requests = requests.filter(r => r.userEmail !== email);
    saveData();
    res.json({ message: `User ${email} and all their content deleted.` });
});

app.delete("/admin/donations/:id", (req, res) => {
    const { id } = req.params;
    donations = donations.filter(d => String(d.id) !== String(id));
    saveData();
    res.json({ message: "Donation removed by admin." });
});

app.delete("/admin/requests/:id", (req, res) => {
    const { id } = req.params;
    requests = requests.filter(r => String(r.id) !== String(id));
    saveData();
    res.json({ message: "Request removed by admin." });
});

function saveData() {
    try {
        const data = { users, donations, requests };
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
        // console.log("Data saved to data.json");
    } catch (error) {
        console.error("Error saving data:", error);
    }
}

loadData();

app.get("/admin/users", (req, res) => {
    res.json(users);
});

app.get("/donations", (req, res) => {
    res.json(donations);
});

app.get("/requests", (req, res) => {
    res.json(requests);
});

app.get("/requests/:id", (req, res) => {
    const request = requests.find(r => String(r.id) === String(req.params.id));
    if (request) {
        res.json(request);
    } else {
        res.status(404).json({ message: "Request not found" });
    }
});

app.post("/requests", (req, res) => {
    const request = { id: Date.now(), ...req.body, status: 'pending', created_at: new Date().toISOString() };
    requests.push(request);
    saveData();
    res.json({ message: "Request added successfully", request });
});

app.post("/donations", (req, res) => {
    try {
        const donation = { id: Date.now(), ...req.body };
        donations.push(donation);
        saveData();
        console.log(`Donation added: ${donation.title} from ${donation.userEmail}`);
        res.json({ message: "Donation added successfully", donation });
    } catch (error) {
        console.error("Error adding donation:", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});

app.delete("/donations/:id", (req, res) => {
    const { id } = req.params;
    console.log(`Received delete request for ID: ${id}`);
    console.log(`Current donations IDs: ${donations.map(d => d.id).join(", ")}`);
    
    const initialLength = donations.length;
    // Use loose equality or explicit conversion to handle any type discrepancies
    donations = donations.filter(d => String(d.id) !== String(id));
    
    if (donations.length < initialLength) {
        console.log(`Successfully deleted donation with ID: ${id}`);
        saveData();
        res.json({ message: "Donation deleted successfully" });
    } else {
        console.warn(`Donation with ID: ${id} not found in store.`);
        res.status(404).json({ message: "Donation not found" });
    }
});

app.post("/signup", (req, res) => {
    const { fullName, email, matricNumber, faculty, department, password } = req.body;
  
  const user = { fullName, email, matricNumber, faculty, department, password};
  users.push(user);
  saveData();

  console.log("User List: ", users);

  res.json({ message: "signup successful", users})
})

app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" })
    }

    res.json({ message: "Login successful", user})
})

app.put("/profile", (req, res) => {
    const { email, fullName, matricNumber, faculty, department, phone, bio, profilePicture } = req.body;
    
    const userIndex = users.findIndex(u => u.email === email);
    if (userIndex === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    // Update user but keep password unchanged
    users[userIndex] = {
        ...users[userIndex],
        fullName,
        matricNumber,
        faculty,
        department,
        phone,
        bio,
        profilePicture
    };
    saveData();

    res.json({ message: "Profile updated successfully", user: users[userIndex] });
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
