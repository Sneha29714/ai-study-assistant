import "./Summary.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import ReactMarkdown from "react-markdown";

function Summary() {
    const { id } = useParams();

    const [note, setNote] = useState(null);
    const navigate = useNavigate();
    useEffect(() => {
        fetchNote();
    }, [id]);

    const fetchNote = async () => {
        try {
            const token = sessionStorage.getItem("token");

            const res = await axios.get(
                `http://localhost:5000/notes/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setNote(res.data);

        } catch (err) {
            console.log("Error fetching summary:",err);
            if (err.response?.status === 401) {
                navigate("/login");
            }
        }
    };

    if (!note) {
        return <h2>Loading...</h2>;
    }

    return (
        <>
        <br></br><br></br><br></br><br></br>
            
            <div className="summary-container">
                
                <h1>{note.title}</h1>

                <hr />

                <h2>Summary</h2>

                <ReactMarkdown>
                    {note.summary || "Summary has not been generated yet."}
                </ReactMarkdown>
            </div>
        </>
    );
}

export default Summary;