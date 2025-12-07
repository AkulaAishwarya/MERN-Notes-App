const Note = require("../models/Note");

// GET /api/notes?search=&category=
exports.getNotes = async (req, res) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (category && category.trim() !== "") {
      filter.category = category.trim();
    }

    if (search && search.trim() !== "") {
      // Use text search if possible
      filter.$text = { $search: search.trim() };
    }

    const notes = await Note.find(filter).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

exports.createNote = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "Title is required" });
    }

    const note = await Note.create({
      title: title.trim(),
      description: description || "",
      category: (category && category.trim()) || "general"
    });

    res.status(201).json(note);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

exports.getNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ error: "Note not found" });
    res.json(note);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Invalid note id" });
  }
};

exports.updateNote = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (title !== undefined && title.trim() === "") {
      return res.status(400).json({ error: "Title cannot be empty" });
    }

    const updateData = {};
    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description;
    if (category !== undefined) updateData.category = category.trim();

    const note = await Note.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true
    });

    if (!note) return res.status(404).json({ error: "Note not found" });

    res.json(note);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Invalid note id or payload" });
  }
};

exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({ error: "Note not found" });
    res.json({ message: "Note deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Invalid note id" });
  }
};
