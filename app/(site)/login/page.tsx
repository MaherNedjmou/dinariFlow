"use client";

import { Mail, Lock, Eye, EyeOff, Wallet } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo_name from '@/public/logo_name.png';
import logo_icon from '@/public/logo_icon.png';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    console.log("Login attempt:", { email, password });
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-blue-100 via-purple-50 to-blue-200 flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* Decorative Blobs */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-300/30 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl"></div>

      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 relative z-10">

        {/* LEFT SIDE - Login Form */}
        <div className="p-12 flex flex-col justify-center">
          
          <div className="space-y-8">
            {/* Header */}
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-foreground">Sign In</h2>
              <p className="text-foreground/60">Log in to continue to Massroufi</p>
            </div>

            {/* Login Form */}
            <form className="space-y-5">
              {/* Email */}

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-3 border border-foreground/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-12 pr-12 py-3 border border-foreground/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground transition"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <Link href="#" className="text-primary text-sm hover:underline">
                  Forgot password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="
                  w-full py-3 rounded-xl bg-primary text-white font-semibold
                  hover:bg-primary/90 transition
                "
              >
                Login
              </button>
            </form>

            {/* Footer */}
            <p className="text-center text-foreground/60 mt-6 text-sm">
              Don't have an account?
              <Link href="/signup" className="text-primary font-medium hover:underline ml-1">
                Sign Up
              </Link>
            </p>
          </div>

        </div>
        
        {/* RIGHT SIDE - Branding */}
        <div className="relative bg-linear-to-br from-blue-50 via-blue-100 to-purple-50 p-12 flex flex-col justify-center overflow-hidden">

          {/* Soft Blobs */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-blue-300/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-purple-300/20 rounded-full blur-3xl"></div>

          <div className="relative z-10 space-y-10">

            {/* Logo */}
            <div className="flex items-center gap-3">
              <Image src={logo_icon} alt="Massroufi Logo" className="w-10 h-10 md:w-12 md:h-12" />
              <Image src={logo_name} alt="Massroufi" className="w-24 h-6 md:w-32 md:h-8" />
            </div>

            {/* Main Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight drop-shadow-sm">
              Welcome Back
            </h1>

            {/* Description */}
            <p className="text-foreground/70 text-lg leading-relaxed max-w-md">
              Ready to manage your expenses and take control of your finances?
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}