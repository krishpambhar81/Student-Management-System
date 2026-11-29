function StudentForm({
    formData,
    setFormData,
    handleSubmit,
    editingId,
    cancelEdit
}) {

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    return (
        <div className="form-container">

            <h2>
                {editingId ? "Update Student" : "Add New Student"}
            </h2>

            <form onSubmit={handleSubmit}>

                <label>Student Name</label>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter student name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label>Course</label>
                <input
                    type="text"
                    name="course"
                    placeholder="Enter course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                />

                <label>City</label>
                <input
                    type="text"
                    name="city"
                    placeholder="Enter city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editingId ? "Update Student" : "Add Student"}
                </button>

                {editingId && (
                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={cancelEdit}
                    >
                        Cancel
                    </button>
                )}

            </form>

        </div>
    );
}

export default StudentForm;