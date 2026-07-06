import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="dashboard">

      {/* Welcome */}
      <div className="welcome">
        <h1>Welcome Back 👋</h1>
        <p>Student Management Dashboard</p>
      </div>

      {/* Statistics */}
      <div className="stats">

        <div className="stat-card blue">
          <h2>👨‍🎓</h2>
          <h3>Students</h3>
          <p>Manage Student Records</p>
        </div>

        <div className="stat-card green">
          <h2>📚</h2>
          <h3>Courses</h3>
          <p>Manage Course Details</p>
        </div>

        <div className="stat-card purple">
          <h2>📝</h2>
          <h3>Enrollments</h3>
          <p>Manage Student Enrollment</p>
        </div>

      </div>

      {/* Modules */}

      <h2 className="module-title">Quick Access</h2>

      <div className="modules">

        {/* Student */}

        <div className="module-card">

          <div className="module-icon">
            👨‍🎓
          </div>

          <h3>Students</h3>

          <p>
            View and manage students.
          </p>

          <Link to="/students" className="btn-open">
            Student Details
          </Link>

          <Link to="/addstudent" className="btn-add">
            Add Student
          </Link>

        </div>

        {/* Course */}

        <div className="module-card">

          <div className="module-icon">
            📚
          </div>

          <h3>Courses</h3>

          <p>
            View and manage courses.
          </p>

          <Link to="/courses" className="btn-open">
            Course Details
          </Link>

          <Link to="/addcourse" className="btn-add">
            Add Course
          </Link>

        </div>

        {/* Enrollment */}

        <div className="module-card">

          <div className="module-icon">
            📝
          </div>

          <h3>Enrollments</h3>

          <p>
            View and manage enrollments.
          </p>

          <Link to="/enrollments" className="btn-open">
            Enrollment Details
          </Link>

          <Link to="/addenrollment" className="btn-add">
            Add Enrollment
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Home;