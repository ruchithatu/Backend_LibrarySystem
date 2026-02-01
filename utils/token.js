import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
dotenv.config();
export const createToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_TOKEN, { expiresIn: process.env.JWT_EXP });
}