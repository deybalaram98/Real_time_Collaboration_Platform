const express = require("express");
const Document = require("../models/Document");
const User = require("../models/User");
const auth = require("../middleware/auth.middleware");

const router = express.Router();

/* =========================
   CREATE DOCUMENT
========================= */
router.post("/", auth, async (req, res) => {
  const { title } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ message: "Document title is required" });
  }

  const doc = await Document.create({
    title,
    owner: req.userId
  });

  res.json(doc);
});

/* =========================
   GET MY + SHARED DOCUMENTS
========================= */
router.get("/", auth, async (req, res) => {
  const docs = await Document.find({
    $or: [
      { owner: req.userId },
      { sharedWith: req.userId }
    ]
  }).sort({ updatedAt: -1 });

  res.json(docs);
});

/* =========================
   GET SINGLE DOCUMENT (ACCESS CHECK)
========================= */
router.get("/:id", auth, async (req, res) => {
  const doc = await Document.findById(req.params.id);

  if (!doc) {
    return res.status(404).json({ message: "Document not found" });
  }

  const hasAccess =
    doc.owner.equals(req.userId) ||
    doc.sharedWith.includes(req.userId);

  if (!hasAccess) {
    return res.status(403).json({ message: "Access denied" });
  }

  res.json(doc);
});

/* =========================
   SHARE DOCUMENT (BY EMAIL)
========================= */
router.post("/:id/share", auth, async (req, res) => {
  const { email } = req.body;

  const userToShare = await User.findOne({ email });
  if (!userToShare) {
    return res.status(404).json({ message: "User not found" });
  }

  const doc = await Document.findById(req.params.id);
  if (!doc) {
    return res.status(404).json({ message: "Document not found" });
  }

  if (!doc.owner.equals(req.userId)) {
    return res.status(403).json({ message: "Only owner can share" });
  }

  await Document.findByIdAndUpdate(req.params.id, {
    $addToSet: { sharedWith: userToShare._id }
  });

  res.json({ message: "Document shared successfully" });
});

module.exports = router;
