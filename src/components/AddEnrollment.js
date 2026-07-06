import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addEnrollment } from "../services/EnrollmentService";
import "../styles/Form.css";

function AddEnrollment() {

    const navigate = useNavigate();

    const [enrollment, setEnrollment] = useState({

        enrollmentId: "",
        studentId: "",
        courseId: "",
        enrollmentDate: ""

    });

    const changeHandler = (e) => {

        setEnrollment({

            ...enrollment,

            [e.target.name]: e.target.value

        });

    };

    const submitHandler = (e) => {

        e.preventDefault();

        addEnrollment(enrollment)

            .then(() => {

                alert("Enrollment Added Successfully");

                navigate("/enrollments");

            })

            .catch((error) => {

                console.log(error);

                alert("Unable to Add Enrollment");

            });

    };

    return (

        <div className="form-card">

            <h2 className="form-title">

                Add Enrollment

            </h2>

            <form onSubmit={submitHandler}>

                <label className="form-label">

                    Enrollment ID

                </label>

                <input

                    type="number"

                    name="enrollmentId"

                    className="form-control"

                    value={enrollment.enrollmentId}

                    onChange={changeHandler}

                    required

                />

                <label className="form-label">

                    Student ID

                </label>

                <input

                    type="number"

                    name="studentId"

                    className="form-control"

                    value={enrollment.studentId}

                    onChange={changeHandler}

                    required

                />

                <label className="form-label">

                    Course ID

                </label>

                <input

                    type="number"

                    name="courseId"

                    className="form-control"

                    value={enrollment.courseId}

                    onChange={changeHandler}

                    required

                />

                <label className="form-label">

                    Enrollment Date

                </label>

                <input

                    type="date"

                    name="enrollmentDate"

                    className="form-control"

                    value={enrollment.enrollmentDate}

                    onChange={changeHandler}

                    required

                />

                <button

                    type="submit"

                    className="save-btn"

                >

                    Save Enrollment

                </button>

                <button

                    type="button"

                    className="cancel-btn"

                    onClick={() => navigate("/enrollments")}

                >

                    Cancel

                </button>

            </form>

        </div>

    );

}

export default AddEnrollment;