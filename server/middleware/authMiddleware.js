const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Authenticate user using JWT
const protect = async (req, res, next) => {
    let token;

    try {
        // Get token from Authorization header
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            token = req.headers.authorization.split(" ")[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Attach user to request
            req.user = await User.findById(decoded.id).select("-password");
            next();
        } else {
            return res.status(401).json({ message: "Not authorized, token missing" });
        }
    } catch (error) {
        console.error(error);
        return res.status(401).json({ message: "Not authorized, token invalid" });
    }
};

// Check admin role
const admin = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        next();
    } else {
        res.status(403).json({ message: "Admin access required" });
    }
};

module.exports = { protect, admin };
