require("dotenv").config();
const express = require("express");
const { db, Track } = require("./database/setup");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Welcome to the Music Library API!");
});

/**
 * GET /api/tracks
 * Returns all tracks
 */
app.get("/api/tracks", async (req, res) => {
  try {
    const tracks = await Track.findAll();
    res.json(tracks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch tracks" });
  }
});

/**
 * GET /api/tracks/:id
 * Returns a single track by ID
 */
app.get("/api/tracks/:id", async (req, res) => {
  const trackId = parseInt(req.params.id);
  try {
    const track = await Track.findByPk(trackId);
    if (!track) {
      return res.status(404).json({ error: "Track not found" });
    }
    res.json(track);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch track" });
  }
});

/**
 * POST /api/tracks
 * Creates a new track
 */
app.post("/api/tracks", async (req, res) => {
  const { songTitle, artistName, albumName, genre, duration, releaseYear } = req.body;

  // Simple input validation
  if (!songTitle || !artistName || !albumName || !genre) {
    return res.status(400).json({ error: "songTitle, artistName, albumName, and genre are required" });
  }

  try {
    const newTrack = await Track.create({ songTitle, artistName, albumName, genre, duration, releaseYear });
    res.status(201).json(newTrack);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create track" });
  }
});

/**
 * PUT /api/tracks/:id
 * Updates an existing track
 */
app.put("/api/tracks/:id", async (req, res) => {
  const trackId = parseInt(req.params.id);
  const { songTitle, artistName, albumName, genre, duration, releaseYear } = req.body;

  try {
    const track = await Track.findByPk(trackId);
    if (!track) {
      return res.status(404).json({ error: "Track not found" });
    }

    // Update track
    await track.update({ songTitle, artistName, albumName, genre, duration, releaseYear });
    res.json(track);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update track" });
  }
});

/**
 * DELETE /api/tracks/:id
 * Deletes a track by ID
 */
app.delete("/api/tracks/:id", async (req, res) => {
  const trackId = parseInt(req.params.id);

  try {
    const track = await Track.findByPk(trackId);
    if (!track) {
      return res.status(404).json({ error: "Track not found" });
    }

    await track.destroy();
    res.json({ message: "Track deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete track" });
  }
});

// Start the server
app.listen(PORT, async () => {
  try {
    await db.authenticate();
    console.log("Database connected successfully.");
  } catch (err) {
    console.error("Unable to connect to the database:", err);
  }
  console.log(`Server running on http://localhost:${PORT}`);
});
