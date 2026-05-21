import bcrypt from "bcrypt";
import db from "../config/db.js";

export const getUsers = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT u.UserID, u.UserName, u.EmployeeID, u.CreatedAt,
              CONCAT(e.FirstName, ' ', e.LastName) AS FullName,
              e.Email, e.Department, e.Position, p.PostName
       FROM mk_user u
       JOIN mk_employees e ON u.EmployeeID = e.EmployeeID
       JOIN mk_post p ON e.PostID = p.PostID
       ORDER BY u.UserID DESC`
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Failed to load users", error: error.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const { UserName, Password, EmployeeID } = req.body;
    if (!UserName || !Password || !EmployeeID) {
      return res.status(400).json({ message: "Username, password and employee are required" });
    }

    const hashed = await bcrypt.hash(Password, 10);
    await db.query("INSERT INTO mk_user (UserName, Password, EmployeeID) VALUES (?, ?, ?)", [UserName, hashed, EmployeeID]);
    res.status(201).json({ message: "Employee user account created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to create user. Employee may already have an account or username exists.", error: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM mk_user WHERE UserID = ?", [id]);
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete user", error: error.message });
  }
};
