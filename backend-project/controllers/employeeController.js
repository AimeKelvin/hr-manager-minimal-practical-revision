import db from "../config/db.js";

export const getEmployees = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT e.*, p.PostName,
              CONCAT(e.FirstName, ' ', e.LastName) AS FullName,
              CASE WHEN u.UserID IS NULL THEN 0 ELSE 1 END AS HasAccount
       FROM mk_employees e
       JOIN mk_post p ON e.PostID = p.PostID
       LEFT JOIN mk_user u ON e.EmployeeID = u.EmployeeID
       ORDER BY e.EmployeeID DESC`
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Failed to load employees", error: error.message });
  }
};

export const createEmployee = async (req, res) => {
  try {
    const {
      PostID,
      FirstName,
      LastName,
      Gender,
      DateOfBirth,
      Email,
      PhoneNumber,
      Position,
      HireDate,
      Salary,
      Status,
      Department,
      Adress
    } = req.body;

    if (!PostID || !FirstName || !LastName || !Gender || !DateOfBirth || !Email || !PhoneNumber || !Position || !HireDate || !Salary || !Status || !Department || !Adress) {
      return res.status(400).json({ message: "All employee fields are required" });
    }

    await db.query(
      `INSERT INTO mk_employees
       (PostID, FirstName, LastName, Gender, DateOfBirth, Email, PhoneNumber, Position, HireDate, Salary, Status, Department, Adress)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [PostID, FirstName, LastName, Gender, DateOfBirth, Email, PhoneNumber, Position, HireDate, Salary, Status, Department, Adress]
    );

    res.status(201).json({ message: "Employee created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to create employee", error: error.message });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM mk_employees WHERE EmployeeID = ?", [id]);
    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete employee", error: error.message });
  }
};
