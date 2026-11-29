import { useState, useEffect } from "react";

import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

import "./App.css";

const API_URL = "http://localhost:3000/students";

function App() {

    const [students, setStudents] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        course: "",
        city: ""
    });

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    // GET - Fetch Students
    async function fetchStudents() {

        try {
            setLoading(true);
            setError("");

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Failed to fetch students");
            }

            const data = await response.json();

            setStudents(data);

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);

        }
    }

    useEffect(() => {
        fetchStudents();
    }, []);

    // POST and PUT - Add or Update Student
    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const url = editingId
                ? `${API_URL}/${editingId}`
                : API_URL;

            const method = editingId ? "PUT" : "POST";

            const response = await fetch(url, {

                method: method,

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(formData)

            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Operation failed");
            }

            setSuccess(data.message);

            setFormData({
                name: "",
                email: "",
                course: "",
                city: ""
            });

            setEditingId(null);

            fetchStudents();

        } catch (err) {

            setError(err.message);

            setSuccess("");

        }
    }

    // Edit Student
    function editStudent(student) {

        setFormData({
            name: student.name,
            email: student.email,
            course: student.course,
            city: student.city
        });

        setEditingId(student._id);

        setSuccess("");
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Cancel Editing
    function cancelEdit() {

        setEditingId(null);

        setFormData({
            name: "",
            email: "",
            course: "",
            city: ""
        });
    }

    // DELETE - Delete Student
    async function deleteStudent(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) return;

        try {

            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Delete failed");
            }

            setSuccess(data.message);

            setError("");

            if (editingId === id) {
                cancelEdit();
            }

            fetchStudents();

        } catch (err) {

            setError(err.message);

            setSuccess("");

        }
    }

    return (

        <div className="App">

            <header>
                <h1>Student Management System</h1>
                <p>React + Node.js + MongoDB</p>
            </header>

            <main>

                {success && (
                    <p className="success">{success}</p>
                )}

                {error && (
                    <p className="error">{error}</p>
                )}

                <StudentForm
                    formData={formData}
                    setFormData={setFormData}
                    handleSubmit={handleSubmit}
                    editingId={editingId}
                    cancelEdit={cancelEdit}
                />

                {loading ? (

                    <h2>Loading Students...</h2>

                ) : (

                    <StudentList
                        students={students}
                        editStudent={editStudent}
                        deleteStudent={deleteStudent}
                    />

                )}

            </main>

        </div>

    );
}

export default App;