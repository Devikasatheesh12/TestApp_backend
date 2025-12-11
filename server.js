// const express = require("express");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());


// // In-memory storage for staff locations
// const staffLocations = {};

// // Receive location updates from staff
// app.post("/api/location", (req, res) => {
//   const { staffId, latitude, longitude, updatedAt } = req.body;

//   if (!staffId || !latitude || !longitude) {
//     return res.status(400).json({ error: "Missing required fields" });
//   }

//   staffLocations[staffId] = { latitude, longitude, updatedAt };
//   console.log("Updated location:", staffLocations[staffId]);

//   res.json({ status: "success" });
// });

// // Get current location of a staff
// app.get("/api/location/:staffId", (req, res) => {
//   res.json(staffLocations[req.params.staffId] || {});
// });


// // Login route for testing
// app.post("/api/login", (req, res) => {
//   const { username, password } = req.body;
//   const staff = staffAccounts.find(u => u.username === username && u.password === password);

//   if (!staff) {
//     return res.status(401).json({ error: "Invalid username or password" });
//   }

//   // Return the staffId to be used for tracking
//   res.json({ staffId: staff.staffId });
// });

// // Start server
// app.listen(5000, () => console.log("Server running on port 5000"));

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

// Store ONLY the latest location for each staff
const staffLocations = {};

// POST location updates
app.post("/api/location", (req, res) => {
  const locations = Array.isArray(req.body) ? req.body : [req.body];

  locations.forEach(({ staffId, latitude, longitude, updatedAt }) => {
    if (!staffId || latitude == null || longitude == null) return;

    // Store ONLY the latest location (replace, don't push)
    staffLocations[staffId] = { 
      latitude, 
      longitude, 
      updatedAt: updatedAt || Date.now() 
    };
    
    console.log(`Updated location for ${staffId}:`, staffLocations[staffId]);
  });

  res.json({ status: "success" });
});

// GET all devices' LATEST locations
app.get("/api/locations", (req, res) => {
  const allDevices = Object.keys(staffLocations).map(staffId => ({
    staffId,
    latitude: staffLocations[staffId].latitude,
    longitude: staffLocations[staffId].longitude,
    updatedAt: staffLocations[staffId].updatedAt
  }));
  
  console.log(`Returning ${allDevices.length} devices`);
  res.json(allDevices);
});

// GET single device's latest location
 


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));