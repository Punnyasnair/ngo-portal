const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Backend Running");
});

// =========================
// Volunteer APIs
// =========================

// Save Volunteer
app.post("/volunteers", (req, res) => {
  const { name, email, mobile, city, skills } = req.body;

  db.run(
    `INSERT INTO volunteers
    (name, email, mobile, city, skills)
    VALUES (?, ?, ?, ?, ?)`,
    [name, email, mobile, city, skills],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: "Database Error",
        });
      }

      res.json({
        message: "Volunteer Saved Successfully",
      });
    }
  );
});

// Get All Volunteers
app.get("/volunteers", (req, res) => {
  db.all("SELECT * FROM volunteers", [], (err, rows) => {
    if (err) {
      return res.status(500).json({
        message: "Error",
      });
    }

    res.json(rows);
  });
});

// =========================
// Event APIs
// =========================

// Create Event
app.post("/events", (req, res) => {
  const {
    name,
    description,
    date,
    location,
    requiredVolunteers,
  } = req.body;

  db.run(
    `INSERT INTO events
    (name, description, date, location, requiredVolunteers)
    VALUES (?, ?, ?, ?, ?)`,
    [
      name,
      description,
      date,
      location,
      requiredVolunteers,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: "Error creating event",
        });
      }

      res.json({
        message: "Event Created Successfully",
      });
    }
  );
});

// Get All Events
app.get("/events", (req, res) => {
  db.all("SELECT * FROM events", [], (err, rows) => {
    if (err) {
      return res.status(500).json({
        message: "Error",
      });
    }

    res.json(rows);
  });
});

// Update Event
app.put("/events/:id", (req, res) => {
  const id = req.params.id;

  const {
    name,
    description,
    date,
    location,
    requiredVolunteers,
  } = req.body;

  db.run(
    `UPDATE events
     SET name = ?,
         description = ?,
         date = ?,
         location = ?,
         requiredVolunteers = ?
     WHERE id = ?`,
    [
      name,
      description,
      date,
      location,
      requiredVolunteers,
      id,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: "Error updating event",
        });
      }

      res.json({
        message: "Event Updated Successfully",
      });
    }
  );
});

// Delete Event
app.delete("/events/:id", (req, res) => {
  const id = req.params.id;

  db.run(
    "DELETE FROM events WHERE id = ?",
    [id],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: "Error deleting event",
        });
      }

      res.json({
        message: "Event Deleted Successfully",
      });
    }
  );
});

// =========================
// Dashboard API
// =========================

app.get("/dashboard", (req, res) => {
  db.get(
    "SELECT COUNT(*) AS totalVolunteers FROM volunteers",
    [],
    (err, volunteerResult) => {
      if (err) {
        return res.status(500).json({
          message: "Error",
        });
      }

      db.get(
        "SELECT COUNT(*) AS totalEvents FROM events",
        [],
        (err, eventResult) => {
          if (err) {
            return res.status(500).json({
              message: "Error",
            });
          }

          res.json({
            totalVolunteers:
              volunteerResult.totalVolunteers,
            totalEvents:
              eventResult.totalEvents,
          });
        }
      );
    }
  );
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});