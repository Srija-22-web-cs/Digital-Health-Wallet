const jwt = require('jsonwebtoken');
const SECRET_KEY = 'super_secret_health_key';

const verifyToken = (req, res, next) => {
    // 1. Get token from header (Format: "Bearer <token>")
    const token = req.headers['authorization'];

    if (!token) {
        return res.status(403).json({ message: 'No token provided' });
    }

    try {
        // 2. Remove "Bearer " prefix and verify
        const decoded = jwt.verify(token.split(' ')[1], SECRET_KEY);
        req.userId = decoded.id; // Save user ID for the next function
        next(); // Move to the controller
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized: Invalid token' });
    }
};

module.exports = verifyToken;