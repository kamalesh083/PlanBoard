import { PenSquareIcon, Trash2Icon } from "lucide-react";
import React from "react";
import { Link } from "react-router";
import instance from "../lib/axios";
import toast from "react-hot-toast";

const NoteCard = ({ note, setNotes }) => {
  const handleDelete = async (e, id) => {
    e.preventDefault(); // Prevent navigation

    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }
    try {
      await instance.delete(`/notes/${id}`);
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id)); // Update state to remove the deleted note
      toast.success("Note Deleted Successfully");
    } catch (error) {
      console.error("Error deleting note:", error);
      if (error.response && error.response.status === 429) {
        toast.error("Too many requests, slow down!", {
          duration: 4000,
          icon: "💀",
        });
      } else {
        toast.error("Failed to delete note");
      }
    }
  };
  return (
    <Link
      to={`/note/${note._id}`}
      className="relative flex flex-col bg-base-200 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-l-4 border-primary"
    >
      {/* Top Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Title */}
        <h3 className="text-xl font-bold text-base-content mb-2 line-clamp-2 tracking-wide">
          {note.title || "Untitled Note"}
        </h3>

        {/* Content */}
        <p className="text-sm text-base-content/80 line-clamp-4 leading-relaxed mb-4">
          {note.content || "No content available..."}
        </p>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center p-3 bg-base-300/50 border-t border-base-300">
        {/* Created At */}
        <span className="text-xs text-base-content/60 italic">
          {new Date(note.createdAt).toLocaleDateString("en-US", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <PenSquareIcon className="w-4 h-4" />

          <button
            className="btn btn-ghost btn-xs text-error"
            onClick={(e) => handleDelete(e, note._id)}
          >
            <Trash2Icon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Link>
  );
};

export default NoteCard;
