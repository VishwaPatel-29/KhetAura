const pool = require("./config/database");

async function testConnection() {
    try {
        const result = await pool.query("SELECT NOW()");
        console.log("PostgreSQL Connected Successfully!");
        console.log(result.rows);
    } catch (error) {
        console.log("Connection Error:", error.message);
    } finally {
        await pool.end();
    }
}

testConnection();