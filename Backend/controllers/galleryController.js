const Gallery = require('../models/Gallery');

// GET /api/gallery
const getGallery = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const images = await Gallery.find(filter).sort({ createdAt: -1 });
    res.json(images);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/gallery (admin)
const addImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'Image file is required' });
    const { caption, category } = req.body;
    const image = await Gallery.create({
      imageUrl: `/uploads/${req.file.filename}`,
      caption: caption || '',
      category: category || 'Other',
    });
    res.status(201).json(image);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/gallery/:id (admin)
const deleteImage = async (req, res) => {
  try {
    const image = await Gallery.findByIdAndDelete(req.params.id);
    if (!image) return res.status(404).json({ message: 'Image not found' });
    res.json({ message: 'Image removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getGallery, addImage, deleteImage };
