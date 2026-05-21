export const requireAuth = (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }
  next();
};

export const requireAdmin = (req, res, next) => {
  if (!req.session.user || req.session.user.role !== "admin") {
    return res.status(403).json({ message: "HR admin access required" });
  }
  next();
};

export const requireEmployee = (req, res, next) => {
  if (!req.session.user || req.session.user.role !== "employee") {
    return res.status(403).json({ message: "Employee access required" });
  }
  next();
};
