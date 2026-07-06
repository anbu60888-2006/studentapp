import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getStudentById,
  updateStudent,
} from "../services/StudentService";
import "../styles/Form.css";

function EditStudent() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [student, setStudent] = useState({

    id: "",
    studentName: "",
    department: ""

  });

  useEffect(() => {

    getStudentById(id)

      .then((response) => {

        setStudent(response.data);

      })

      .catch((error) => {

        console.log(error);

      });

  }, [id]);

  const changeHandler = (e) => {

    setStudent({

      ...student,

      [e.target.name]: e.target.value

    });

  };

  const submitHandler = (e) => {

    e.preventDefault();

    updateStudent(id, student)

      .then(() => {

        alert("Student Updated Successfully");

        navigate("/students");

      })

      .catch((error) => {

        console.log(error);

        alert("Unable to Update Student");

      });

  };

  return (

    <div className="form-card">

      <h2 className="form-title">

        Edit Student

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

          readOnly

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

        <button
          type="submit"
          className="save-btn"
        >
          Update Student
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

export default EditStudent;