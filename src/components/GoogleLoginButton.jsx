"use client";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function GoogleLoginButton() {
  const router = useRouter();

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);

      Swal.fire({
        icon: "success",
        title: "Logged in with Google!",
        toast: true,
        position: "top-end",
        timer: 2000,
        showConfirmButton: false,
      });

      router.push("/");
    } catch (error) {
      Swal.fire({ icon: "error", title: error.message });
    }
  };

  return (
    <button
      onClick={handleGoogleLogin}
      className="w-full bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600"
    >
      Continue with Google
    </button>
  );
}
