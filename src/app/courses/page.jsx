import Link from "next/link";



const Courses = async () => {
  const res = await fetch("http://localhost:5000/courses", {
    cache: "no-store",
  });

  const courses = await res.json();

  return (
    <div >
        <h1 className="text-3xl font-bold text-center my-4">Premium Courses</h1>
        <p className="text-lg text-gray-500 text-center my-4">Discover our full collection of online courses designed to help you learn, grow, and achieve your goals. 
          Browse all available courses in one place and find the perfect fit for your learning journey.</p>
       <div className="flex justify-center mt-6">
        <input
          type="text"
          placeholder="Search courses..."  
          className="w-full max-w-xl px-4 py-2 border border-gray-300 rounded-lg
                     focus:ring-2 focus:ring-black focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
  {courses.map((course) => (
    <div
      key={course._id}
      className=" text-black rounded-xl shadow-xl overflow-hidden bg-gray-100 hover:shadow-xl transition border border-gray-300"
    >
      {/* Image */}
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-60 "
      />

      <div className="p-5">
        {/* Title */}
        <h2 className="text-xl font-semibold mb-2">{course.title}</h2>

        {/* Description */}
        <p className="text-sm text-gray-700 mb-4 line-clamp-2">
          {course.short_description}
        </p>

        {/* Price + Button */}
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold">${course.price}</span>

          <Link
            href={`/courses/${course._id}`}
            className=" px-5 py-2 border font-semibold border-black text-black rounded-md transition-all duration-300 hover:rounded-full"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  ))}
</div>

    </div>
  );
};

export default Courses;
