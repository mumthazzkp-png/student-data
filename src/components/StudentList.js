import React from "react";

function StudentList({ students, deleteStudent, editData }) {
  return (
    <div>
      <h2>Student List</h2>

      {students.length === 0 ? (
        <p>No Students Added</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.course}</td>

                <td>
                  <button onClick={() => editData(student)}>
                    Edit
                  </button>

                  <button onClick={() => deleteStudent(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;