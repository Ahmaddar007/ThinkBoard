import { useGSAP } from "@gsap/react";
import axios from "axios";
import { ArrowLeftIcon, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router";
import { gsap } from "gsap";
import { Power2 } from "gsap";

const NoteDetailPage = () => {
  useGSAP(() => {
    gsap.from("#delete-button", {
      x: 200,
      opacity: 0,
      duration: 1,
      delay: 0.8,
      ease: Power2.easeIn,
    });
    gsap.to(".icon", {
      rotate: 180,
      opacity: 1,
      yoyo: true,
      repeat: 1,
      delay: 1,
      ease: Power2.easeInOut,
    });
  });
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  // Fetch Note
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        toast.error("Failed to fetch note details");
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/notes/${id}`);
      toast.success("Note deleted");
      navigate("/");
    } catch (error) {
      toast.error("Failed to delete note");
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await axios.put(`http://localhost:5000/api/notes/${id}`, note);
      toast.success("Note updated successfully");
    } catch (error) {
      toast.error("Failed to save changes");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return <div className="p-10 text-center text-white">Loading...</div>;

  return (
    <div className="min-h-screen py-10 bg-neutral-950 text-white">
      <div className="max-w-3xl mx-auto px-5">
        {/* Top Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 border border-neutral-700 rounded-full hover:bg-neutral-800 transition"
          >
            <ArrowLeftIcon className="icon size-6" />
            <span className="font-medium">Back</span>
          </Link>

          <button
            id="delete-button"
            onClick={handleDelete}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition shadow"
          >
            <Trash2 className="w-5 h-5" />
            Delete
          </button>
        </div>

        {/* Card Container */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl shadow-xl p-7">
          {/* Title */}
          <div className="mb-6">
            <label className="block text-neutral-300 font-semibold mb-2 text-sm">
              Title
            </label>
            <input
              type="text"
              placeholder="Enter note title"
              className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-white"
              value={note?.title || ""}
              onChange={(e) => setNote({ ...note, title: e.target.value })}
            />
          </div>

          {/* Content */}
          <div className="mb-8">
            <label className="block text-neutral-300 font-semibold mb-2 text-sm">
              Content
            </label>
            <textarea
              placeholder="Write your note content here..."
              rows={8}
              className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-white"
              value={note?.content || ""}
              onChange={(e) => setNote({ ...note, content: e.target.value })}
            ></textarea>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow-lg"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteDetailPage;
