const { Sequelize, DataTypes } = require("sequelize");
require("dotenv").config();
const fs = require("fs");
const path = require("path");

// Ensure /database folder exists
const dbDir = path.join(__dirname, "database");
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
}

// Use .env DB_NAME or fallback
const dbName = process.env.DB_NAME || "music_library.db";

// Create Sequelize instance
const db = new Sequelize({
    dialect: "sqlite",
    storage: path.join(dbDir, dbName),
    logging: console.log
});

// Create Track model
const Track = db.define("Track", {
    trackId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    songTitle: {
        type: DataTypes.STRING,
        allowNull: false
    },
    artistName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    albumName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    genre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    duration: {
        type: DataTypes.INTEGER, // seconds
        allowNull: true
    },
    releaseYear: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
});

// Setup function
async function setupDatabase() {
    try {
        await db.authenticate();
        console.log("Connection to database established successfully.");

        // Sync models → creates the Track table
        await db.sync({ force: true });
        console.log("Database & tables created at:", path.join("database", dbName));

        await db.close();
    } catch (error) {
        console.error("Unable to connect to the database:", error);
    }
}

// Run setup if file is executed directly
if (require.main === module) {
    setupDatabase();
}

module.exports = { db, Track };
