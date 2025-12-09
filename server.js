const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const staffAccounts = [
  { username: "me", password: "1234", staffId: "staff_001" }
];
// In-memory storage for staff locations
const staffLocations = {};

// Receive location updates from staff
app.post("/api/location", (req, res) => {
  const { staffId, latitude, longitude, updatedAt } = req.body;

  if (!staffId || !latitude || !longitude) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  staffLocations[staffId] = { latitude, longitude, updatedAt };
  console.log("Updated location:", staffLocations[staffId]);

  res.json({ status: "success" });
});

// Get current location of a staff
app.get("/api/location/:staffId", (req, res) => {
  res.json(staffLocations[req.params.staffId] || {});
});


// Login route for testing
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const staff = staffAccounts.find(u => u.username === username && u.password === password);

  if (!staff) {
    return res.status(401).json({ error: "Invalid username or password" });
  }

  // Return the staffId to be used for tracking
  res.json({ staffId: staff.staffId });
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
