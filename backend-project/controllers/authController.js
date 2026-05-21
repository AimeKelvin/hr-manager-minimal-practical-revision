import bcrypt from "bcrypt";
import db from "../config/db.js";

export const login = async (req, res) => {
  try {
    const { username, password, portal } = req.body;

    if (!username || !password || !portal) {
      return res.status(400).json({
        message: "Username, password, and portal are required",
      });
    }

    // =========================
    // ADMIN LOGIN
    // =========================
    if (portal === "admin") {
      const [rows] = await db.query(
        "SELECT * FROM Admins WHERE Username = ?",
        [username]
      );

      const admin = rows[0];

      if (!admin) {
        return res.status(401).json({
          message: "Invalid admin credentials",
        });
      }

      const ok = await bcrypt.compare(password, admin.Password);

      if (!ok) {
        return res.status(401).json({
          message: "Invalid admin credentials",
        });
      }

      req.session.user = {
        id: admin.AdminID,
        fullName: admin.FullName,
        username: admin.Username,
        createdAt: admin.CreatedAt,
        role: "admin",
      };

      return res.json({
        message: "Login successful",
        user: req.session.user,
      });
    }

    // =========================
    // EMPLOYEE LOGIN
    // =========================
    if (portal === "employee") {
      const [rows] = await db.query(
        `SELECT 
          u.UserID,
          u.EmployeeID,
          u.UserName,
          u.Password,
          u.CreatedAt AS UserCreatedAt,

          e.PostID,
          e.FirstName,
          e.LastName,
          e.Gender,
          e.DateOfBirth,
          e.Email,
          e.PhoneNumber,
          e.Position,
          e.HireDate,
          e.Salary,
          e.Status,
          e.Department,
          e.Adress,
          e.CreatedAt AS EmployeeCreatedAt,

          p.PostName,

          CONCAT(e.FirstName, ' ', e.LastName) AS FullName
        FROM mk_user u
        JOIN mk_employees e ON u.EmployeeID = e.EmployeeID
        JOIN mk_post p ON e.PostID = p.PostID
        WHERE u.UserName = ?`,
        [username]
      );

      const user = rows[0];

      if (!user) {
        return res.status(401).json({
          message: "Invalid employee credentials",
        });
      }

      const ok = await bcrypt.compare(password, user.Password);

      if (!ok) {
        return res.status(401).json({
          message: "Invalid employee credentials",
        });
      }

      if (user.Status !== "Active") {
        return res.status(403).json({
          message: "Your employee account is not active",
        });
      }

      req.session.user = {
        id: user.UserID,
        employeeId: user.EmployeeID,

        username: user.UserName,
        fullName: user.FullName,

        firstName: user.FirstName,
        lastName: user.LastName,

        gender: user.Gender,
        dateOfBirth: user.DateOfBirth,

        email: user.Email,
        phone: user.PhoneNumber,
        address: user.Adress,

        postId: user.PostID,
        postName: user.PostName,

        position: user.Position,
        department: user.Department,

        hireDate: user.HireDate,
        salary: user.Salary,

        status: user.Status,

        userCreatedAt: user.UserCreatedAt,
        employeeCreatedAt: user.EmployeeCreatedAt,

        role: "employee",
      };

      return res.json({
        message: "Login successful",
        user: req.session.user,
      });
    }

    return res.status(400).json({
      message: "Invalid portal",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
};

export const me = (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({
      message: "Not authenticated",
    });
  }

  return res.json({
    user: req.session.user,
  });
};

export const logout = (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("hr_session");

    return res.json({
      message: "Logged out",
    });
  });
};