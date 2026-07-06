import { NavLink } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <div className="logo">
        🎓 StudentMS
      </div>

      <div className="menu">

        <NavLink to="/dashboard" className="menu-item">
          🏠 Dashboard
        </NavLink>

        <div className="menu-title">
          STUDENTS
        </div>

        <NavLink to="/dashboard/students" className="menu-item">
          👨 Student Details
        </NavLink>

        <NavLink to="/dashboard/addstudent" className="menu-item">
          ➕ Add Student
        </NavLink>

        <div className="menu-title">
          COURSES
        </div>

        <NavLink to="/dashboard/courses" className="menu-item">
          📚 Course Details
        </NavLink>

        <NavLink to="/dashboard/addcourse" className="menu-item">
          ➕ Add Course
        </NavLink>

        <div className="menu-title">
          ENROLLMENTS
        </div>

        <NavLink to="/dashboard/enrollments" className="menu-item">
          📝 Enrollment Details
        </NavLink>

        <NavLink to="/dashboard/addenrollment" className="menu-item">
          ➕ Add Enrollment
        </NavLink>

      </div>

    </div>
  );
}

export default Sidebar;