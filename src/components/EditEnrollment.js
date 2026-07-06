import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getEnrollmentById,
    updateEnrollment
} from "../services/EnrollmentService";
import "../styles/Form.css";

function EditEnrollment() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [enrollment, setEnrollment] = useState({

        enrollmentId: "",
        studentId: "",
        courseId: "",
        enrollmentDate: ""

    });

    useEffect(() => {

        getEnrollmentById(id)

            .then((response) => {

                setEnrollment(response.data);

            })

            .catch((error) => {

                console.log(error);

            });

    }, [id]);

    const changeHandler = (e) => {

        setEnrollment({

            ...enrollment,

            [e.target.name]: e.target.value

        });

    };

    const submitHandler = (e) => {

        e.preventDefault();

        updateEnrollment(id, enrollment)

            .then(() => {

                alert("Enrollment Updated Successfully");

                navigate("/enrollments");

            })

            .catch((error) => {

                console.log(error);

                alert("Unable to Update Enrollment");

            });

    };

    return (

        <div className="form-card">

            <h2 className="form-title">

                Edit Enrollment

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

                    readOnly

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

                    Update Enrollment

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

export default EditEnrollment;