import db from '../Db/db.js';
const table="borrows";

class BorrowModel {
    static async createBorrowModel({user_id, book_id, borrow_date, return_date}) {
        const query = `INSERT INTO ${table} (user_id, book_id, borrow_date, return_date) VALUES (?, ?, ?, ?)`;
        const [result] = await db.execute(query, [user_id, book_id, borrow_date, return_date]);
        return result.insertId;
    }
    static async getBorrowByIdModel(id) {
        const query = `SELECT * FROM ${table} WHERE id = ?`;
        const [rows] = await db.execute(query, [id]);
        return rows[0];
    }
    static async updateBorrowModel(id, {user_id, book_id, borrow_date, return_date}) {
        const query = `UPDATE ${table} SET user_id = ?, book_id = ?, borrow_date = ?, return_date = ? WHERE id = ?`;
        const [result] = await db.execute(query, [user_id, book_id, borrow_date, return_date, id]);
        return result.affectedRows;
    }
    static async deleteBorrowModel(id) {
        const query = `DELETE FROM ${table} WHERE id = ?`;
        const [result] = await db.execute(query, [id]);
        return result.affectedRows;
    }
    static async getBorrowsByUserIdModel(user_id) {
        const query = `SELECT * FROM ${table} WHERE user_id = ?`;
        const [rows] = await db.execute(query, [user_id]);
        return rows;
    }
}
export default BorrowModel;