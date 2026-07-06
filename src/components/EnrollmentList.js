import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getAllEnrollments,
  deleteEnrollment,
} from "../services/EnrollmentService";
import "../styles/Table.css";

function EnrollmentList() {

  const [enrollments, setEnrollments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadEnrollments();
  }, []);

  const loadEnrollments = () => {

    getAllEnrollments()
      .then((response) => {
        setEnrollments(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  };

  const handleDelete = (id) => {

    if (window.confirm("Delete this Enrollment?")) {

      deleteEnrollment(id)
        .then(() => {

          alert("Enrollment Deleted Successfully");
          loadEnrollments();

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

          <h2>Enrollment Details</h2>

          <p>Manage Student Enrollments</p>

        </div>

        <Link
          to="/addenrollment"
          className="add-btn"
        >
          + Add Enrollment
        </Link>

      </div>

      <div className="table-card">

        <table className="table table-hover">

          <thead>

            <tr>

              <th>Enrollment ID</th>

              <th>Student ID</th>

              <th>Course ID</th>

              <th>Date</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {

              enrollments.length > 0 ?

                enrollments.map((enrollment) => (

                  <tr key={enrollment.enrollmentId}>

                    <td>{enrollment.enrollmentId}</td>

                    <td>{enrollment.studentId}</td>

                    <td>{enrollment.courseId}</td>

                    <td>{enrollment.enrollmentDate}</td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() =>
                          navigate(`/editenrollment/${enrollment.enrollmentId}`)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          handleDelete(enrollment.enrollmentId)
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
                    colSpan="5"
                    className="text-center"
                  >

                    No Enrollment Records Found

                  </td>

                </tr>

            }

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default EnrollmentList;