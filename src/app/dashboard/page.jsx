"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function Dashboard() {
  const [courses, setCourses] = useState([]);

  const fetchCourses = async () => {
    const res = await fetch("http://localhost:5000/courses");
    const data = await res.json();
    setCourses(data);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const deleteCourse = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This course will be deleted!",
      icon: "warning",
      showCancelButton: true,
    });

    if (confirm.isConfirmed) {
      await fetch(`http://localhost:5000/courses/${id}`, {
        method: "DELETE",
      });

      Swal.fire("Deleted!", "", "success");
      fetchCourses();
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold text-center mb-6">Manage Courses</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <div key={course._id} className="border p-4 rounded shadow">
            <img src={course.image} className="h-40 w-full object-cover mb-3" />
            <h2 className="text-xl font-bold">{course.title}</h2>
            <button
              onClick={() => deleteCourse(course._id)}
              className="mt-3 bg-red-600 text-white py-2 rounded w-full"
            >
              Delete Course
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
