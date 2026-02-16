const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

const validateSignIn = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (
    typeof email !== "string" ||
    email.trim() === "" ||
    !emailRegex.test(email)
  ) {
    return res.status(400).json({ error: "not a valid email address" });
  }
  if (typeof password !== "string" || password.length < 6) {
    return res.status(400).json({ error: "not a valid password" });
  }
  next();
};

const isAuthenticated = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // Extract token - handle both "Bearer token" and "token" formats
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7) // Remove "Bearer " prefix
    : authHeader; // Use as-is

  const SECRET_KEY = process.env.SECRET_KEY;

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      console.log("Token verification error:", err.message);
      return res.status(401).json({ message: "Invalid token" });
    }
    req.user = decoded;
    next();
  });
};

const isAdmin = (req, res, next) => {
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Access denied. Admins only." });
  }
  next();
};

module.exports = {
  validateSignIn,
  isAuthenticated,
  isAdmin,
};
