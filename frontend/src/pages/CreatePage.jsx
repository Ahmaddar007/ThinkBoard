import { useGSAP } from "@gsap/react";
import axios from "axios";
import gsap, { Elastic, Power0, Power1, Power2 } from "gsap";
import { SplitText } from "gsap/all";
import { ArrowRightIcon } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";

const CreatePage = () => {
  const wordSplit = new SplitText("span", { type: "words,chars" });
  const titleSplit = new SplitText("h2", { type: "words,chars" });
  gsap.fromTo(
    titleSplit.chars,
    { opacity: 0, y: -40 },
    {
      opacity: 1,
      y: 0,
      yoyo: true,
      duration: 1,
      ease: Power0.easeIn,
      stagger: 0.09,
    }
  );
  gsap.fromTo(
    wordSplit.chars,
    { opacity: 0, y: -40 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power2.out",
      stagger: 0.05,
    }
  );
  useGSAP(() => {
    gsap.from("input, textarea, label", {
      y: 100,
      opacity: 0,
      duration: 1,
      delay: 0.8,
      ease: Power0.easeIn,
    });
    gsap.to("button", {
      x: -200,
      opacity: 1,
      duration: 1,
      delay: 0.8,
      ease: Power1.easeIn,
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
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("All fields are required");
      return;
    }
    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/notes", {
        title,
        content,
      });
      toast.success("Note created successfully");
      navigate("/");
    } catch (error) {
      console.log("Error creating note:", error);
      toast.error("Failed to create note");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex justify-center items-start py-12 px-4 text-white">
      <div className="w-full max-w-xl">
        <Link
          to="/"
          className="w-40 flex items-center justify-center gap-2 px-4 py-2 border border-neutral-700 rounded-full text-gray-300 hover:bg-neutral-800 hover:text-white mb-6 transition"
        >
          <ArrowRightIcon className="icon size-6" />
          <span>Back</span>
        </Link>

        {/* Back Button */}

        {/* Card */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-semibold mb-8 text-center">
            Create New Note
          </h2>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-neutral-300 text-sm mb-2">
                Title
              </label>
              <input
                type="text"
                placeholder="Enter note title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            {/* Content */}
            <div>
              <label className="block text-neutral-300 text-sm mb-2">
                Content
              </label>
              <textarea
                placeholder="Write your note..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={6}
                className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-green-500 outline-none resize-none"
              />
            </div>

            {/* Submit */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow-lg"
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;
