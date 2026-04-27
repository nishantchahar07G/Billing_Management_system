const jwt = require('jsonwebtoken');
const { AppError } = require('../utils/ApiResponse');

const verifyJWT = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return next(new AppError("Unauthorized", 401));

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return next(new AppError("Invalid Token", 401));
    req.user = decoded; 
    next();
  });
};

const checkPermission = (slug) => (req, res, next) => {
  if (!req.user.permissions.includes(slug)) {
    return next(new AppError("Forbidden: Insufficient Permissions", 403));
  }
  next();
};

module.exports = { verifyJWT, checkPermission };