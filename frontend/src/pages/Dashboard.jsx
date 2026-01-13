import { useEffect, useState } from "react";
import {
  createDocument,
  getDocuments,
  shareDocument
} from "../api/documentApi";

export default function Dashboard() {
  const [docs, setDocs] = useState([]);

  // Create document modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [title, setTitle] = useState("");

  // Share document modal
  const [shareDocId, setShareDocId] = useState(null);
  const [shareEmail, setShareEmail] = useState("");

  // Load documents (owned + shared)
  useEffect(() => {
    getDocuments()
      .then(res => setDocs(res.data))
      .catch(err => console.error(err));
  }, []);

  // Create document (WITH try-catch)
  const handleCreate = async () => {
    if (!title.trim()) {
      alert("Please enter document name");
      return;
    }

    try {
      const res = await createDocument({ title });
      window.location = `/doc/${res.data._id}`;
    } catch (err) {
      console.error(err);
      alert("Failed to create document");
    }
  };

  // Share document (WITH try-catch)
  const handleShare = async () => {
    if (!shareEmail.trim()) {
      alert("Please enter user email");
      return;
    }

    try {
      await shareDocument(shareDocId, shareEmail);
      alert("Document shared successfully");
      setShareEmail("");
      setShareDocId(null);
    } catch (err) {
      console.error(err);
      alert("Failed to share document");
    }
  };

  return (
    <>
      <div className="app-title">Real-time Collaboration Platform</div>

      <div className="dashboard">
        {/* Create Document Button */}
        <button
          className="create-btn"
          onClick={() => setShowCreateModal(true)}
        >
          + Create New Document
        </button>

        {/* Create Document Modal */}
        {showCreateModal && (
          <div className="modal">
            <div className="modal-box">
              <h3>Create New Document</h3>

              <input
                type="text"
                placeholder="Enter document name"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <button onClick={handleCreate}>Create</button>
              <button onClick={() => setShowCreateModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Share Document Modal */}
        {shareDocId && (
          <div className="modal">
            <div className="modal-box">
              <h3>Share Document</h3>

              <input
                type="email"
                placeholder="Enter user email"
                value={shareEmail}
                onChange={(e) => setShareEmail(e.target.value)}
              />

              <button onClick={handleShare}>Share</button>
              <button onClick={() => setShareDocId(null)}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Document List */}
        <div className="doc-list">
          {docs.map(doc => (
            <div key={doc._id} className="doc-item">
              <span
                onClick={() => window.location = `/doc/${doc._id}`}
                style={{ cursor: "pointer" }}
              >
                {doc.title}
              </span>

              <button
                style={{ marginLeft: "10px" }}
                onClick={() => setShareDocId(doc._id)}
              >
                Share
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
