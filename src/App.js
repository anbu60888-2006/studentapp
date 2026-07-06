import { Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import MainLayout from "./layouts/MainLayout";

import Home from "./components/Home";

import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";
import EditStudent from "./components/EditStudent";

import CourseList from "./components/CourseList";
import AddCourse from "./components/AddCourse";
import EditCourse from "./components/EditCourse";

import EnrollmentList from "./components/EnrollmentList";
import AddEnrollment from "./components/AddEnrollment";
import EditEnrollment from "./components/EditEnrollment";

function App() {
  return (
    <Routes>

      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Dashboard Layout */}
      <Route path="/dashboard" element={<MainLayout />}>

        <Route index element={<Home />} />

        {/* Student */}
        <Route path="students" element={<StudentList />} />
        <Route path="addstudent" element={<AddStudent />} />
        <Route path="editstudent/:id" element={<EditStudent />} />

        {/* Course */}
        <Route path="courses" element={<CourseList />} />
        <Route path="addcourse" element={<AddCourse />} />
        <Route path="editcourse/:id" element={<EditCourse />} />

        {/* Enrollment */}
        <Route path="enrollments" element={<EnrollmentList />} />
        <Route path="addenrollment" element={<AddEnrollment />} />
        <Route path="editenrollment/:id" element={<EditEnrollment />} />

      </Route>

    </Routes>
  );
}

export default App;