import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCourses, deleteCourse } from "../services/CourseService";
import "../styles/Table.css";

function CourseList() {

    const [courses, setCourses] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        loadCourses();
    }, []);

    const loadCourses = () => {

        getCourses()
            .then((response) => {

                setCourses(response.data);

            })
            .catch((error) => {

                console.log(error);

            });

    };

    const handleDelete = (id) => {

        if (window.confirm("Delete this course?")) {

            deleteCourse(id)
                .then(() => {

                    alert("Course Deleted Successfully");
                    loadCourses();

                })
                .catch((error) => {

                    console.log(error);
                    alert("Delete Failed");

                });

        }

    };

    return (

        <div>

            <div className="page-header">

                <div className="page-title">

                    <h2>Course Details</h2>

                    <p>Manage Course Information</p>

                </div>

                <Link
                    to="/addcourse"
                    className="add-btn"
                >
                    + Add Course
                </Link>

            </div>

            <div className="table-card">

                <table className="table table-hover">

                    <thead>

                        <tr>

                            <th>Course ID</th>

                            <th>Course Name</th>

                            <th>Credits</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            courses.length > 0 ?

                                courses.map((course) => (

                                    <tr key={course.courseId}>

                                        <td>{course.courseId}</td>

                                        <td>{course.courseName}</td>

                                        <td>{course.credits}</td>

                                        <td>

                                            <button

                                                className="edit-btn"

                                                onClick={() =>
                                                    navigate(`/editcourse/${course.courseId}`)
                                                }

                                            >
                                                Edit
                                            </button>

                                            <button

                                                className="delete-btn"

                                                onClick={() =>
                                                    handleDelete(course.courseId)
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

                                        No Course Records Found

                                    </td>

                                </tr>

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default CourseList;