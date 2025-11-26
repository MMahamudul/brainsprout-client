"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-gray-200 text-black border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wide">
          BrainSprout
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-lg">
          <Link href="/" className="hover:text-gray-300 transition">Home</Link>
          <Link href="/courses" className="hover:text-gray-300 transition">Courses</Link>
          <Link href="/create" className="hover:text-gray-300 transition">Create Course</Link>
          <Link href="/pricing" className="hover:text-gray-300 transition">Pricing</Link>
         
        </div>

        {/* Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className="px-5 py-2 border text-lg font-bold border-black text-black rounded-md hover:bg-white hover:rounded-full"
          >
            Log in
          </Link>

          <Link
            href="/register"
            className="px-5 py-2 text-lg font-bold bg-black text-white rounded-md hover:rounded-full"
          >
            Register
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-black border-t border-white/10 px-6 py-4 space-y-4">
          <Link href="/" className="block hover:text-gray-300 transition">Home</Link>
          <Link href="/courses" className="block hover:text-gray-300 transition">Courses</Link>
          <Link href="/create" className="block hover:text-gray-300 transition">Create Course</Link>
          <Link href="/pricing" className="block hover:text-gray-300 transition">Pricing</Link>

          <div className="pt-4 flex flex-col gap-3">
            <Link
              href="/login"
              className="px-5 py-2 border border-white text-white rounded-md text-center hover:bg-white hover:rounded-full  transition"
            >
              Log in
            </Link>

            <Link
              href="/signup"
              className="px-5 py-2 bg-white text-black rounded-md text-center hover:rounded-full transition"
            >
              Sign up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}


