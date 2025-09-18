import Note from "../models/Note.js";

const getAllNotes = async (_, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json(notes);
  } catch (err) {
    console.error("Get method Err", err.message);
    res.status(500).send("Server Error in Get Method");
  }
};

const getNotesById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).send("Note not found");
    }
    res.status(200).json(note);
  } catch (err) {
    console.error("Get by ID method Err", err.message);
    res.status(500).send("Server Error in Get by ID Method");
  }
};

const createNotes = async (req, res) => {
  try {
    const { title, content } = req.body;

    // Validation
    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and Content are required" });
    }

    const newNote = new Note({
      title,
      content,
    });

    const savedNote = await newNote.save();
    res.status(201).json(savedNote);
  } catch (error) {
    console.error("Error creating note:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

const updateNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).send("Note not found");
    }
    if (title) note.title = title; // update only if provided
    if (content) note.content = content;
    await note.save();
    res.status(200).send("note updated successfully");
  } catch (error) {}
};

const deleteNotes = async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).send("Note not found");
    }
    res.status(200).send("note deleted successfully");
  } catch (error) {
    console.error("Delete method Err", error.message);
    res.status(500).send("Server Error in Delete Method");
  }
};

export { getAllNotes, getNotesById, createNotes, updateNotes, deleteNotes };
