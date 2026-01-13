const Document = require("../models/Document");

module.exports = (io) => {
  io.on("connection", (socket) => {

    socket.on("join-document", async ({ docId, userId }) => {
      const doc = await Document.findById(docId);
      if (!doc) return;

      const hasAccess =
        doc.owner.equals(userId) ||
        doc.sharedWith.includes(userId);

      if (!hasAccess) return;

      socket.join(docId);
    });

    socket.on("edit-document", async ({ docId, content }) => {
      await Document.findByIdAndUpdate(docId, { content });
      socket.to(docId).emit("receive-changes", content);
    });
  });
};
