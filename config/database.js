const pg = require("pg");

require("dotenv").config();

/**
 * -------------- DATABASE ----------------
 */

const pool = new pg.Pool({
  connectionString: process.env.DB_STRING,
});

// Create the users table if it doesn't already exist
pool.query(`
    CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        hash TEXT NOT NULL,
        salt TEXT NOT NULL
    );
    `);

// Expose the connection
module.exports = pool;
