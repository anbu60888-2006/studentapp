import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addStudent } from "../services/StudentService";
import "../styles/Form.css";

function AddStudent() {

    const navigate = useNavigate();

    const [student, setStudent] = useState({

        id: "",
        studentName: "",
        department: "",
        email: ""

    });

    const changeHandler = (e) => {

        setStudent({

            ...student,

            [e.target.name]: e.target.value

        });

    };

    const submitHandler = (e) => {

        e.preventDefault();

        addStudent(student)

            .then(() => {

                alert("Student Added Successfully");

                navigate("/students");

            })

            .catch((error) => {

                console.log(error);

                alert("Unable to Add Student");

            });

    };

    return (

        <div className="form-card">

            <h2 className="form-title">

                Add Student

            </h2>

            <form onSubmit={submitHandler}>

                <label className="form-label">

                    Student ID

                </label>

                <input

                    type="number"

                    name="id"

                    className="form-control"

                    value={student.id}

                    onChange={changeHandler}

                    required

                />

                <label className="form-label">

                    Student Name

                </label>

                <input

                    type="text"

                    name="studentName"

                    className="form-control"

                    value={student.studentName}

                    onChange={changeHandler}

                    required

                />

                <label className="form-label">

                    Department

                </label>

                <input

                    type="text"

                    name="department"

                    className="form-control"

                    value={student.department}

                    onChange={changeHandler}

                    required

                />
                <label className="form-label">

                    Email

                </label>

                <input

                    type="text"

                    name="email"

                    className="form-control"

                    value={student.email}

                    onChange={changeHandler}

                    required

                />

                <button

                    type="submit"

                    className="save-btn"

                >

                    Save Student

                </button>

                <button

                    type="button"

                    className="cancel-btn"

                    onClick={() => navigate("/students")}

                >

                    Cancel

                </button>

            </form>

        </div>

    );

}

export default AddStudent;