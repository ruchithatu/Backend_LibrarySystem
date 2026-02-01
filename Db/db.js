import sql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

const db = sql.createPool({
    host: process.env.SQL_HOST,
    user: process.env.SQL_USER,
    password: process.env.SQL_PASS,
    database: process.env.SQL_DB,
    port: process.env.SQL_PORT
});

export const dbConnect = async () => {
    try {
        const connection=await db.getConnection();
        console.log("Database connected successfully.");
        connection.release();
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
}

export default db;