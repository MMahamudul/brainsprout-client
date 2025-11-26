
"use client";

import { useState } from "react";
import { auth } from "@/lib/firebase.config";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
} from "firebase/auth";
import Swal from "sweetalert2";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Google Login
  const handleGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);

      document.cookie = `firebaseAuthToken=true; path=/;`;

      Swal.fire("Login Successful!", "", "success");
      window.location.href = "/dashboard";
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  // Email Login
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);
      document.cookie = `firebaseAuthToken=true; path=/;`;

      Swal.fire("Logged in!", "", "success");
      window.location.href = "/dashboard";
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  return (
    <div className="max-w-md mx-auto p-8 mt-16 border shadow rounded-xl space-y-6">
      <h1 className="text-3xl font-bold text-center">Login</h1>

      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-black text-white py-3 rounded">
          Login
        </button>
      </form>

      <button
        onClick={handleGoogle}
        className="w-full bg-red-500 text-white py-3 rounded"
      >
        Login with Google
      </button>

      <p className="text-center">
        Don’t have an account?{" "}
        <a href="/register" className="text-blue-600 underline">
          Register
        </a>
      </p>
    </div>
  );
}
