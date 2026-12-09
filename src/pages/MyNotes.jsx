import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyNotes.css";
import Navbar from "../components/Navbar";

function MyNotes() {
    const [notes, setNotes] = useState([]);
    const navigate = useNavigate();

    // Get token
    const token = sessionStorage.getItem("token");

    // Common authorization headers
    const authHeaders = {
        Authorization: `Bearer ${token}`
    };

    // Fetch notes when page loads
    const fetchNotes = async () => {
        try {
            console.log("Fetching notes...");

            const res = await axios.get(
                "http://localhost:5000/notes",
                { headers: authHeaders }
            );

            console.log("Notes received:", res.data);

            setNotes(res.data);

        } catch (err) {
            console.error(
                "Failed to fetch notes:",
                err.response?.data || err.message
            );
        }
    };

    useEffect(() => {
        fetchNotes();
    }, []);

    // Delete note
    const deleteNote = async (id) => {
        try {
            await axios.delete(
                `http://localhost:5000/notes/${id}`,
                { headers: authHeaders }
            );

            setNotes(prev =>
                prev.filter(note => note.id !== id)
            );

        } catch (err) {
            console.error("Delete failed:", err.response?.data || err.message);
        }
    };

    // Generate summary
    const handleSummary = async (note) => {
        try {
            if (!note.summary) {
                await axios.post(
                    `http://localhost:5000/notes/${note.id}/summary`,
                    {},
                    { headers: authHeaders }
                );
            }

            navigate(`/summary/${note.id}`);

        } catch (err) {
            console.error("Summary error:", err.response?.data || err.message);
        }
    };

    // Generate flashcards
    const handleFlashcards = async (note) => {
        try {
            if (!note.flashcards) {
                await axios.post(
                    `http://localhost:5000/notes/${note.id}/flashcards`,
                    {},
                    { headers: authHeaders }
                );
            }

            navigate(`/flashcard/${note.id}`);

        } catch (err) {
            console.error("Flashcard error:", err.response?.data || err.message);
        }
    };

    // Generate quiz
    const handleQuiz = async (note) => {
        try {
            if (!note.quiz) {
                await axios.post(
                    `http://localhost:5000/notes/${note.id}/quiz`,
                    {},
                    { headers: authHeaders }
                );
            }

            navigate(`/quiz/${note.id}`);

        } catch (err) {
            console.error("Quiz error:", err.response?.data || err.message);
        }
    };

    return (
        <>
            <Navbar />

            <br /><br /><br />

            <div className="notes-container">

                {notes.length === 0 && (
                    <p>No notes uploaded yet.</p>
                )}

                {notes.map((note) => (
                    <div className="note-card" key={note.id}>

                        <h2 className="note-title">
                            {note.title}
                        </h2>

                        <p className="date">
                            Uploaded:{" "}
                            {new Date(note.uploadedAt).toLocaleDateString()}
                        </p>

                        <div className="button-group">

                            <button
                                className="view-btn"
                                onClick={() =>
                                    window.open(
                                        `http://localhost:5000/${note.filePath}`,
                                        "_blank"
                                    )
                                }
                            >
                                📄 View PDF
                            </button>

                            <button
                                className="study-btn"
                                onClick={() => handleSummary(note)}
                            >
                                {note.summary ? "✔ Summary" : "➕ Summary"}
                            </button>

                            <button
                                className="study-btn"
                                onClick={() => handleQuiz(note)}
                            >
                                {note.quiz?.length ? "✔ Quiz" : "➕ Quiz"}
                            </button>

                            <button
                                className="study-btn"
                                onClick={() => handleFlashcards(note)}
                            >
                                {note.flashcards?.length ? "✔ Flashcards" : "➕ Flashcards"}
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => deleteNote(note.id)}
                            >
                                🗑 Delete
                            </button>

                        </div>
                    </div>
                ))}

            </div>
        </>
    );
}

export default MyNotes;
