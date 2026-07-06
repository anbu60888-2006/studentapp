import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCourseById, updateCourse } from "../services/CourseService";
import "../styles/Form.css";

function EditCourse() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [course, setCourse] = useState({

        courseId: "",
        courseName: "",
        credits: ""

    });

    useEffect(() => {

        getCourseById(id)

            .then((response) => {

                setCourse(response.data);

            })

            .catch((error) => {

                console.log(error);

            });

    }, [id]);

    const changeHandler = (e) => {

        setCourse({

            ...course,

            [e.target.name]: e.target.value

        });

    };

    const submitHandler = (e) => {

        e.preventDefault();

        updateCourse(id, course)

            .then(() => {

                alert("Course Updated Successfully");

                navigate("/courses");

            })

            .catch((error) => {

                console.log(error);

                alert("Unable to Update Course");

            });

    };

    return (

        <div className="form-card">

            <h2 className="form-title">

                Edit Course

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

                    readOnly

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

                    Update Course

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

export default EditCourse;