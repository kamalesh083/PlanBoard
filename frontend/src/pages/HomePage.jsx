import React, { useEffect, useState } from "react";
import { Navbar } from "../components/Navbar";
import NoteCard from "../components/NoteCard";
import RateLimitExceeded from "../components/RateLimitUI";
import instance from "../lib/axios";
import toast from "react-hot-toast";
import Loading from "../components/Loading";
import NotesNotFound from "../components/NotesNotFound";

const HomePage = () => {
  const [isRateLimited, setRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await instance.get("/notes");

        console.log(res.data);
        setNotes(res.data);
        setLoading(false);
        setRateLimited(false);
      } catch (error) {
        console.error("Error fetching notes:", error);
        if (error.response?.status === 429) {
          setRateLimited(true);
        } else {
          toast.error("Error fetching notes");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);
  if (loading) {
    <Loading />;
  }
  return (
    <div className="min-h-screen">
      <Navbar />
      {isRateLimited && <RateLimitExceeded />}

      <div className="max-w-7xl mx-auto p-4 mt-6">
        {notes.length === 0 && !isRateLimited && <NotesNotFound />}
        {notes.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <div className="" key={note.id}>
                <NoteCard key={note.id} note={note} setNotes={setNotes} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
