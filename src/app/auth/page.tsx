"use client";

import { useState } from "react";
import { signup, login } from "./actions";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold text-center">Founder Login</h1>

        <input
          className="w-full border p-2 rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={() => signup(email, password)}
          className="w-full bg-black text-white p-2 rounded"
        >
          Sign Up
        </button>

        <button
          onClick={() => login(email, password)}
          className="w-full border p-2 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}
