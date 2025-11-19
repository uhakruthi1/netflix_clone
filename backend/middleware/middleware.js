import express from "express";
import jwt from "jsonwebtoken";


export const authenticatetoken = (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; 
    console.log(token)
    if (!token) {
      return res.status(401).json({ message: "Authentication failed" });
    }

    const decrypted = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decrypted; 
    next();
  } catch (err) {
    console.error("Auth middleware error:", err.message);
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};