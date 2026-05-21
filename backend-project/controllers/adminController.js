import bcrypt from "bcrypt";
import db from "../config/db.js";

export const getAdmins = async (req, res) => {
  try {
    const [admins] = await db.query(
      "SELECT AdminID, FullName, Username, CreatedAt FROM Admins ORDER BY AdminID DESC"
    );

    res.json(admins);
  } catch (error) {
    res.status(500).json({ message: "Failed to get admins" });
  }
};

export const createAdmin = async (req, res) => {
  try {
    const { FullName, Username, Password } = req.body;

    if (!FullName || !Username || !Password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const hashedPassword = await bcrypt.hash(Password, 10);

    await db.query(
      "INSERT INTO Admins (FullName, Username, Password) VALUES (?, ?, ?)",
      [FullName, Username, hashedPassword]
    );

    res.status(201).json({ message: "Admin created successfully" });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ message: "Username already exists" });
    }

    res.status(500).json({ message: "Failed to create admin" });
  }
};

export const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM Admins WHERE AdminID = ?", [id]);

    res.json({ message: "Admin deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete admin" });
  }
};