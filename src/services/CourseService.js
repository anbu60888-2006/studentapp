import axios from "axios";

const API_URL = "http://localhost:7115/api/Course";

export const getCourses = () => {
  return axios.get(API_URL);
};

export const getCourseById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

export const addCourse = (course) => {
  return axios.post(API_URL, course);
};

export const updateCourse = (id, course) => {
  return axios.put(`${API_URL}/${id}`, course);
};

export const deleteCourse = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};