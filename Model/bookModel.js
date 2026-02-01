import db from '../Db/db.js';
const table="books";

class BookModel {
    static async createBookModel({title, author, genre, published_year, isbn}) {
        const query = `INSERT INTO ${table} (title, author, genre, published_year, isbn) VALUES (?, ?, ?, ?, ?)`;
        const [result] = await db.execute(query, [title, author, genre, published_year, isbn]);
        return result.insertId;
    }
    static async getBookByIdModel(id) {
        const query = `SELECT * FROM ${table} WHERE id = ?`;
        const [rows] = await db.execute(query, [id]);
        return rows[0];
    }
    static async updateBookModel(id, {title, author, genre, published_year, isbn}) {
        const query = `UPDATE ${table} SET title = ?, author = ?, genre = ?, published_year = ?, isbn = ? WHERE id = ?`;
        const [result] = await db.execute(query, [title, author, genre, published_year, isbn, id]);
        return result.affectedRows;
    }
    static async deleteBookModel(id) {
        const query = `DELETE FROM ${table} WHERE id = ?`;
        const [result] = await db.execute(query, [id]);
        return result.affectedRows;
    }
}
export default BookModel;
