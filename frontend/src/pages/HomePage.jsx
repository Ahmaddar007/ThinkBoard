import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import NotesCard from "../components/NoteCard";

const HomePage = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const result = await axios.get("http://localhost:5000/api/notes");

        setNotes(result.data);
        setLoading(false);
      } catch (error) {
        console.log("Unable to fetch Data", error);
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  return (
    <div>
      <Navbar />

      <main className="mx-auto max-w-7xl p-4">
        <h2 className="text-2xl font-bold mb-4">All Notes</h2>

        {loading ? (
          <p>Loading notes...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {notes.map((note) => (
              <NotesCard key={note._id} note={note} setNotes={setNotes} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;
