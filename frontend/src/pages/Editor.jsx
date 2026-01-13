import { useEffect, useState } from "react";
import { socket } from "../socket";
import { getDocument } from "../api/documentApi";
import { useParams } from "react-router-dom";

export default function Editor() {
  const { id } = useParams();
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    // Load document (owner or shared user)
    getDocument(id)
      .then(res => {
        setContent(res.data.content || "");
        setTitle(res.data.title);
      })
      .catch(() => {
        alert("You do not have access to this document");
      });

    // Join socket room
    socket.emit("join-document", id);

    // Listen for real-time updates
    socket.on("receive-changes", (updatedContent) => {
      setContent(updatedContent);
    });

    // Cleanup
    return () => {
      socket.off("receive-changes");
    };
  }, [id]);

  // Handle local edit + broadcast
  const handleChange = (e) => {
    const value = e.target.value;
    setContent(value);

    socket.emit("edit-document", {
      docId: id,
      content: value
    });
  };

  return (
    <>
      <div className="app-title">Real-time Collaboration Platform</div>

      <div className="editor">
        <h3>{title}</h3>

        <textarea
          value={content}
          onChange={handleChange}
          placeholder="Start collaborating..."
        />
      </div>
    </>
  );
}
