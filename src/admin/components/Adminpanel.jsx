import React, { useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3000");

function AdminNotificationModal({ isOpen, onClose }) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  if (!isOpen) return null;

  const sendNotification = () => {
    if (!title || !message) {
      alert("Please enter title and message");
      return;
    }

    socket.emit("sendNotification", {
      title,
      message,
    });

    setTitle("");
    setMessage("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-xl w-96 p-6">
        <h2 className="text-lg font-semibold mb-4">
          Send Notification to Users
        </h2>

        <input
          type="text"
          placeholder="Notification Title"
          className="w-full border rounded-lg p-2 mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Notification Message"
          className="w-full border rounded-lg p-2 mb-4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
          >
            Cancel
          </button>

          <button
            onClick={sendNotification}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminNotificationModal;
