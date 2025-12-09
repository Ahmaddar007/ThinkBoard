import axios from "axios";
import { PenSquareIcon, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router";

const NoteCard = ({ note, setNotes }) => {
  const handleDelete = async (e) => {
    e.preventDefault();
    if (window.confirm("Are you sure you want to delete this note?")) {
      try {
        await axios.delete(`http://localhost:5000/api/notes/${note._id}`);
        setNotes((prev) => prev.filter((n) => n._id !== note._id));
        toast.success("Note deleted successfully");
      } catch (error) {
        console.log("Error deleting note:", error);
        toast.error("Failed to delete note");
      }
    }
  };

  return (
    <Link
      to={`/note/${note._id}`}
      className="
        note-card 
        group 
        border border-gray-600/30 
        bg-gray-800/60 
        p-5 
        rounded-2xl 
        shadow-md 
        backdrop-blur 
        hover:bg-gray-700/50 
        transition-all 
        duration-300 
        hover:shadow-xl 
        hover:-translate-y-1
      "
    >
      <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-400 transition-colors">
        {note.title}
      </h3>

      <p className="text-gray-300 mb-4 line-clamp-3">{note.content}</p>

      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-400">
          {new Date(note.createdAt).toLocaleDateString()}
        </span>

        <div className="flex items-center gap-3">
          <PenSquareIcon className="hover:text-blue-400 transition-colors cursor-pointer" />

          <Trash2
            onClick={handleDelete}
            className="text-red-700 hover:text-red-500 cursor-pointer transition-colors"
          />
        </div>
      </div>
    </Link>
  );
};

export default NoteCard;
