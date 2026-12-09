
const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  // Decode the exact token received by backend
  const decoded = jwt.decode(token);

  console.log("\n========== JWT DEBUG ==========");
  console.log("Token received:", !!token);

  if (!decoded) {
    console.log("Invalid token payload");
    return res.status(401).json({ message: "Invalid token" });
  }

  console.log("User ID:", decoded.userId);
  console.log("Issued:", new Date(decoded.iat * 1000).toISOString());
  console.log("Expires:", new Date(decoded.exp * 1000).toISOString());
  console.log("Current:", new Date().toISOString());

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = verified.userId;
    console.log("JWT STATUS: VALID");

    next();

  } catch (error) {
    console.log("JWT STATUS:", error.name);
    console.log("ERROR:", error.message);

    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};

module.exports = authMiddleware;
