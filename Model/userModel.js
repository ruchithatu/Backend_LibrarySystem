import db from '../Db/db.js';

const table="users";

class UserModel {
    static async createUserModel({name, email, password,phone,address}) {
        const query = `INSERT INTO ${table} (name, email, password, phone, address) VALUES (?, ?, ?, ?, ?)`;
        const [result] = await db.execute(query, [name, email, password, phone, address]);
        return result.insertId;
    }
    static async loginUserModel(email) {
        const query = `SELECT * FROM ${table} WHERE email = ?`;
        const [rows] = await db.execute(query, [email]);
        return rows[0];
    }
}
export default UserModel;