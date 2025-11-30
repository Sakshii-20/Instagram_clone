const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

const SECRET = process.env.JWT_SECRET || "your_jwt_secret";

async function authusermiddleware(req, res, next) {
    const token = req.cookies?.token || req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ message: "Please login first" });

    try {
        const decoded = jwt.verify(token, SECRET);
        const user = await User.findById(decoded.id);
        if (!user) return res.status(401).json({ message: "User not found" });

        req.user = user; 
        next();
    } catch (err) {
        console.error(err);
        return res.status(401).json({ message: "Invalid token" });
    }
}

module.exports = { authusermiddleware };
