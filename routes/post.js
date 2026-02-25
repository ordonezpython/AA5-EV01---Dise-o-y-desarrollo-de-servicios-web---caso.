const express = require('express');
const router = express.Router();
const Post = require('../modelos/post');

router.get('/', async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Crear 
router.post('/', async (req, res) => {
  console.log('Body recibido:', req.body);
  const post = new Post({
    title: req.body.title,
    descripcion: req.body.descripcion
  });
  try {
    const savedPost = await post.save();
    res.json(savedPost);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Obtener por ID
router.get('/:postId', async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ mensaje: 'Post no encontrado' });
    res.json(post);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Eliminar
router.delete('/:postId', async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.postId);
    res.json({ mensaje: 'Post eliminado' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Actualizar
router.patch('/:postId', async (req, res) => {
  try {
    const updatePost = await Post.findByIdAndUpdate(
      req.params.postId,
      { $set: req.body },
      { new: true }
    );
    res.json(updatePost);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;