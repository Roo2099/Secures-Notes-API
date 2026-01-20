const Note = require("../models/Note");

// Creates the Notes
async function createNote(req, res) {
try{
    // Read Data from Request
    const {title, content} = req.body;
    const userId = req.user.userId;

    if (!title || !content){
        return res
        .status(400)
        .json({message: "Title and content are required."});
    }

    const note = await Note.create({
        title,
        content,
        userId
    });
    // Return if Successful
    return res.status(201).json(note);

} catch (err){

    // Return if Error
    console.error("Error Creating The Note:", err.message);
    return res
    .status(500)
    .json({message: "Server Error."});
}
    
}

// GET Notes

async function getNotes(req, res) {
    try{
        // Read Data from Request
        const userId = req.user.userId;
        const notes = await Note.find({ userId }).sort({ createdAt: -1 });

        // Return if Successful
        return res.status(200).json(notes);

    } catch(err){
        // Return if error
        return res
        .status(500)
        .json({message: "Server Error."});
    }
    
}

// GET /notes/:id
async function getNoteById(req, res) {
  try {
    const userId = req.user.userId;
    const { id } = req.params;

    const note = await Note.findOne({ _id: id, userId });

    if (!note) {
      return res.status(404).json({ message: "Note not found." });
    }

    return res.status(200).json(note);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid note id." });
    }

    console.error("Error fetching note by id:", err.message);
    return res.status(500).json({ message: "Server Error." });
  }
}

// PUT /notes/:id
async function updateNote(req, res) {
  try {
    const userId = req.user.userId;
    const { id } = req.params;
    const { title, content } = req.body;

    // Build updates object only with provided fields
    const updates = {};
    if (title !== undefined) updates.title = title;
    if (content !== undefined) updates.content = content;

    // If nothing to update
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Nothing to update." });
    }

    const updatedNote = await Note.findOneAndUpdate(
      { _id: id, userId },
      updates,
      { new: true }
    );

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found." });
    }

    return res.status(200).json(updatedNote);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid note id." });
    }

    console.error("Error updating note:", err.message);
    return res.status(500).json({ message: "Server Error." });
  }
}

// DELETE /notes/:id
async function deleteNote(req, res) {
  try {
    const userId = req.user.userId;
    const { id } = req.params;

    const deletedNote = await Note.findOneAndDelete({ _id: id, userId });

    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found." });
    }

    return res.status(200).json({ message: "Note deleted." });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid note id." });
    }

    console.error("Error deleting note:", err.message);
    return res.status(500).json({ message: "Server Error." });
  }
}



// Exports the functions 
module.exports = {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
};