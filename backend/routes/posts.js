const express = require("express");
const Post = require("../models/Post");
const auth = require("../middleware/auth");
const checkRole = require("../middleware/roleAuth");

const router = express.Router();

router.post("/", [auth, checkRole(["admin"])], async (req, res) => {
  try {
    const post = new Post({ ...req.body, author: req.user.id });
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ msg: "Error al crear el post", error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ msg: "Error al obtener los posts", error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ msg: "Post no encontrado" });
    }
    res.json(post);
  } catch (err) {
    res.status(500).json({ msg: "Error al obtener el post", error: err.message });
  }
});

module.exports = router;
