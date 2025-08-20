const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Admin = {
    login: async (username, password) => {
        // Use parameterized query for safety
        const result = await db.query(
            "SELECT * FROM Admin WHERE Username = ?",
            [username]
        );
console.log("DB result:", result); // <-- Add this
        // Depending on your DB driver, adjust this line:
        const admin = result[0] || (result.recordset ? result.recordset[0] : null);

        if (!admin) {
            throw new Error('Admin not found');
        }

        // Verify password with bcrypt
        const isMatch = await bcrypt.compare(password, admin.Password);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }

        // Generate JWT
        const token = jwt.sign(
            { id: admin.AdminID, username: admin.Username },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        return { 
            token, 
            admin: { id: admin.AdminID, username: admin.Username, email: admin.Email } 
        };
    },

    verifyToken: (token) => {
        return jwt.verify(token, process.env.JWT_SECRET);
    }
};

module.exports = Admin;
