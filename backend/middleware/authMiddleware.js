import jwt from "jsonwebtoken";

const getToken = (req) => {
  const header = req.headers.authorization;
  if (header && header.startsWith("Bearer ")) {
    return header.split(" ")[1];
  }
  return null;
};

export const protect = (req, res, next) => {
  const token = getToken(req);

  if (!token) {
    res.status(401);
    throw new Error("Please login first");
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    res.status(401);
    throw new Error("Token expired or invalid");
  }

  next();
};

export const softAuth = (req, res, next) => {
  const token = getToken(req);

  if (token) {
    try {
      req.user = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      req.user = null;
    }
  }

  next();
};

export const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      res.status(403);
      throw new Error("You are not allowed to do this");
    }
    next();
  };
};
