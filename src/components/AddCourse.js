import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addCourse } from "../services/CourseService";
import "../styles/Form.css";

function AddCourse() {

    const navigate = useNavigate();

    const [course, setCourse] = useState({

        courseId: "",
        courseName: "",
        credits: ""

    });

    const changeHandler = (e) => {

        setCourse({

            ...course,

            [e.target.name]: e.target.value

        });

    };

    const submitHandler = (e) => {

        e.preventDefault();

        addCourse(course)

            .then(() => {

                alert("Course Added Successfully");

                navigate("/courses");

            })

            .catch((error) => {

                console.log(error);

                alert("Unable to Add Course");

            });

    };

    return (

        <div className="form-card">

            <h2 className="form-title">

                Add Course

            </h2>

            <form onSubmit={submitHandler}>

                <label className="form-label">

                    Course ID

                </label>

                <input

                    type="number"

                    name="courseId"

                    className="form-control"

                    value={course.courseId}

                    onChange={changeHandler}

                    required

                />

                <label className="form-label">

                    Course Name

                </label>

                <input

                    type="text"

                    name="courseName"

                    className="form-control"

                    value={course.courseName}

                    onChange={changeHandler}

                    required

                />

                <label className="form-label">

                    Credits

                </label>

                <input

                    type="number"

                    name="credits"

                    className="form-control"

                    value={course.credits}

                    onChange={changeHandler}

                    required

                />

                <button

                    type="submit"

                    className="save-btn"

                >

                    Save Course

                </button>

                <button

                    type="button"

                    className="cancel-btn"

                    onClick={() => navigate("/courses")}

                >

                    Cancel

                </button>

            </form>

        </div>

    );

}

export default AddCourse;