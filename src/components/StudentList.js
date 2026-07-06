import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getStudents, deleteStudent } from "../services/StudentService";
import "../styles/Table.css";

function StudentList() {

    const [students, setStudents] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = () => {
        getStudents()
            .then((response) => {
                console.log(response.data);
                setStudents(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    };

    const handleDelete = (id) => {

        if (window.confirm("Delete this student?")) {

            deleteStudent(id)
                .then(() => {

                    alert("Student Deleted Successfully");
                    loadStudents();

                })
                .catch((err) => {

                    console.log(err);
                    alert("Delete Failed");

                });

        }

    };

    return (

        <div>

            <div className="page-header">

                <div className="page-title">

                    <h2>Student Details</h2>

                    <p>Manage Student Information</p>

                </div>

                <Link
                    to="/dashboard/addstudent"
                    className="add-btn"
                >   

                + Add Student
                </Link>

            </div>

            <div className="table-card">

                <table className="table table-hover">

                    <thead>

                        <tr>

                            <th>ID</th>

                            <th>Student Name</th>

                            <th>Department</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            students.length > 0 ?

                                students.map((student) => (

                                    <tr key={student.id}>

                                        <td>{student.id}</td>

                                        <td>{student.studentName}</td>

                                        <td>{student.department}</td>

                                        <td>

                                            <button

                                                className="edit-btn"

                                                onClick={() =>
                                                    navigate(`/dashboard/editstudent/${student.id}`)
                                                }

                                            >

                                                Edit

                                            </button>

                                            <button

                                                className="delete-btn"

                                                onClick={() =>
                                                    handleDelete(student.id)
                                                }

                                            >

                                                Delete

                                            </button>

                                        </td>

                                    </tr>

                                ))

                                :

                                <tr>

                                    <td
                                        colSpan="4"
                                        className="text-center"
                                    >

                                        No Student Records Found

                                    </td>

                                </tr>

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default StudentList;