// src/middleware/auth.js
const jwt = require("jsonwebtoken");

function auth(req, res, next) {
  try {
    // Get Authorization header
    const authHeader = req.headers.authorization;

    // Checks header exists and starts with "Bearer "
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ message: "Authorization token missing or invalid." });
    }

    // Extract token (remove "Bearer ")
    const token = authHeader.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to request
    req.user = {
      userId: decoded.userId,
      email: decoded.email,
    };

    // Continue to next middleware / controller
    next();

  } catch (err) {
    return res
      .status(401)
      .json({ message: "Invalid or expired token." });
  }
}

module.exports = auth;
