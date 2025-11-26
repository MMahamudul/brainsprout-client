import Link from "next/link";
import React from "react";

const page = async ({ params }) => {
  const { id } = await params;
  const res = await fetch(`http://localhost:5000/courses/${id}`, {
    cache: "no-store",
  });
  const course = await res.json();
  return (
    <div>
      <div className="my-10 w-full mx-auto px-10 py-10 border-gray-500 shadow-xl rounded-lg">
        <div className="w-full h-64 md:h-80 rounded-xl overflow-hidden  mb-6  shadow-xl">
          <img
            src={course.image}
            alt="Course Banner"
            className="w-full h-full object-cover "
          />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-4">${course.title}</h1>

        <p className="text-xl font-semibold text-green-600 mb-6">
          ${course.price}
        </p>

        <div className="text-gray-700 leading-relaxed text-base md:text-lg">
          <p>{course.short_description}</p>
        </div>
        <Link
          href="/courses"
          className="inline-block mb-6 px-4 py-2 border border-black rounded-md transition-all duration-300 hover:rounded-full my-10"
        >
          Back
        </Link>
      </div>
    </div>
  );
};

export default page;
