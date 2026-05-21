import db from "../config/db.js";

export const getPosts = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM mk_post ORDER BY PostID DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Failed to load posts", error: error.message });
  }
};

export const createPost = async (req, res) => {
  try {
    const { PostName } = req.body;
    if (!PostName) return res.status(400).json({ message: "Post name is required" });

    await db.query("INSERT INTO mk_post (PostName) VALUES (?)", [PostName]);
    res.status(201).json({ message: "Post created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to create post", error: error.message });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM mk_post WHERE PostID = ?", [id]);
    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete post. Make sure no employees are using this post.", error: error.message });
  }
};
