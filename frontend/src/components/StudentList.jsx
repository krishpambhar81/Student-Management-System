function StudentList({ students, editStudent, deleteStudent }) {

    return (
        <div className="table-container">

            <h2>Student Records</h2>

            <table>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>City</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {students.length === 0 ? (

                        <tr>
                            <td colSpan="6">
                                No students found
                            </td>
                        </tr>

                    ) : (

                        students.map((student, index) => (

                            <tr key={student._id}>
                                <td>{index + 1}</td>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.course}</td>
                                <td>{student.city}</td>

                                <td>
                                    <button
                                        className="edit-btn"
                                        onClick={() => editStudent(student)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteStudent(student._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>
    );
}

export default StudentList;