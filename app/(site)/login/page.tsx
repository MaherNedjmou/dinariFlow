"use client";

import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Test account credentials
    if (email === "user@gmail.com" && password === "1234") {
      // Successful login - redirect to dashboard
      router.push("/dashboard");
    } else {
      // Invalid credentials
      setError("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-green-100 via-purple-50 to-green-200 flex items-center justify-center p-4 md:p-6 relative overflow-hidden">

      <div className="w-full max-w-5xl bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 relative z-10">

        {/* LEFT SIDE - Login Form */}
        <div className="p-6 md:p-8 lg:p-12 flex flex-col justify-center">
          
          <div className="space-y-6 md:space-y-8">
            {/* Header */}
            <div className="space-y-1 md:space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Sign In</h2>
              <p className="text-sm md:text-base text-foreground/60">Log in to continue to DinariFlow</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
              
              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                  {error}
                </div>
              )}

              {/* Email */}
              <div className="space-y-1.5 md:space-y-2">
                <label htmlFor="email" className="text-xs md:text-sm font-medium text-foreground">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-foreground/40" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-10 md:pl-12 pr-3 md:pr-4 py-2.5 md:py-3 text-sm md:text-base border border-foreground/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5 md:space-y-2">
                <label htmlFor="password" className="text-xs md:text-sm font-medium text-foreground">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-foreground/40" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 md:pl-12 pr-10 md:pr-12 py-2.5 md:py-3 text-sm md:text-base border border-foreground/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground transition"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4 md:w-5 md:h-5" /> : <Eye className="w-4 h-4 md:w-5 md:h-5" />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <Link href="#" className="text-primary text-xs md:text-sm hover:underline">
                  Forgot password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full py-2.5 md:py-3 text-sm md:text-base rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition"
              >
                Login
              </button>
            </form>

            {/* Footer */}
            <p className="text-center text-foreground/60 text-xs md:text-sm">
              Don't have an account?
              <Link href="/signup" className="text-primary font-medium hover:underline ml-1">
                Sign Up
              </Link>
            </p>
          </div>

        </div>
        
        {/* RIGHT SIDE - Branding */}
        <div className="relative bg-linear-to-br from-green-50 via-green-100 to-purple-50 p-6 md:p-10 lg:p-12 flex flex-col justify-center overflow-hidden">

          <div className="relative z-10 space-y-6 md:space-y-8 lg:space-y-10">

            {/* Main Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight drop-shadow-sm">
              Welcome Back
            </h1>

            {/* Description */}
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed max-w-md">
              Ready to manage your expenses and take control of your finances?
            </p>

            {/* Test Account Info */}
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-xs md:text-sm">
              <p className="font-medium mb-1">Test Account:</p>
              <p>Email: user@gmail.com</p>
              <p>Password: 1234</p>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}