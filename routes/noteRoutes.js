const express = require("express");
const auth = require("../middleware/auth");

const {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");

const router = express.Router();

// Protect all note routes
router.use(auth);

// Get id's
router.post("/", createNote);
router.get("/", getNotes);

router.get("/:id", getNoteById);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

module.exports = router;
