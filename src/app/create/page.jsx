"use client";

import { useState } from "react";
import Swal from "sweetalert2";

export default function AddCoursePage() {
  const [formData, setFormData] = useState({
    title: "",
    short_description: "",
    price: "",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      Swal.fire({
        icon: "success",
        title: "Course added successfully!",
        toast: true,
        position: "top-end",
        timer: 2500,
        showConfirmButton: false,
      });

      setFormData({
        title: "",
        short_description: "",
        price: "",
        image: "",
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Failed to add course",
        toast: true,
        position: "top-end",
        timer: 2500,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow-md border p-8 rounded-xl mt-10">
      <h1 className="text-3xl font-bold text-center mb-6">Add New Course</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Title */}
        <div>
          <label className="block font-semibold mb-1">Title</label>
          <input
            type="text"
            name="title"
            placeholder="Course title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            required
          />
        </div>

        {/* Short Description */}
        <div>
          <label className="block font-semibold mb-1">Short Description</label>
          <textarea
            name="short_description"
            placeholder="Short description"
            value={formData.short_description}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            rows={3}
            required
          ></textarea>
        </div>

        {/* Price */}
        <div>
          <label className="block font-semibold mb-1">Price ($)</label>
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            required
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="block font-semibold mb-1">Image URL</label>
          <input
            type="text"
            name="image"
            placeholder="https://example.com/image.jpg"
            value={formData.image}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
        >
          Add Course
        </button>
      </form>
    </div>
  );
}
