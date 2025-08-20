const Admin = require('../models/adminModel');

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const { token, admin } = await Admin.login(username, password);
        res.json({ token, admin });
    } catch (err) {
        res.status(401).json({ message: err.message });
    }
};

exports.verifyToken = async (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    try {
        const decoded = Admin.verifyToken(token);
        req.admin = decoded;
        next();
    } catch (err) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};