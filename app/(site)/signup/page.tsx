"use client";

import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    console.log("Login attempt:", { email, password });
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-green-100 via-purple-50 to-green-200 flex items-center justify-center p-4 md:p-6 relative overflow-hidden">
      
      {/* Decorative Blobs */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-green-300/30 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl"></div>

      <div className="w-full max-w-5xl bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 relative z-10">
        
        {/* LEFT SIDE - Branding */}
        <div className="relative bg-linear-to-bl from-green-50 via-green-100 to-purple-50 p-6 md:p-10 lg:p-12 flex flex-col justify-center overflow-hidden">

          {/* Soft Blobs */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-green-300/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-purple-300/20 rounded-full blur-3xl"></div>

          <div className="relative z-10 space-y-6 md:space-y-8 lg:space-y-10">

            {/* Main Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight drop-shadow-sm">
              Smarter Money.  
              <span className="text-primary block">Better Control.</span>
            </h1>

            {/* Description */}
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed max-w-md">
              Manage your expenses effortlessly with clean insights, simple inputs, 
              and powerful features designed to help you stay in control every day.
            </p>

            {/* Features List */}
            <div className="space-y-3 md:space-y-4 pt-2">
              {[
                "Track all expenses with one click",
                "Set monthly budgets and savings goals",
                "Get clear insights & spending charts",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 md:w-6 md:h-6 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 md:w-4 md:h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm md:text-base text-foreground/80">{item}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* RIGHT SIDE - Signup Form */}
        <div className="p-6 md:p-8 lg:p-12 flex flex-col justify-center">
          
          <div className="space-y-6 md:space-y-8">
            
            {/* Header */}
            <div className="space-y-1 md:space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Sign Up</h2>
              <p className="text-sm md:text-base text-foreground/60">Create your account to get started</p>
            </div>

            {/* Form */}
            <div className="space-y-4 md:space-y-6">
              
              {/* Email Input */}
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

              {/* Password Input */}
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
                <p className="text-xs text-foreground/50">Use 8 or more characters with a mix of letters, numbers & symbols</p>
              </div>

              {/* Sign Up Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-primary text-white font-semibold py-2.5 md:py-3 text-sm md:text-base rounded-xl hover:bg-primary/90 transition"
              >
                Sign Up
              </button>

              {/* Sign In Link */}
              <p className="text-center text-xs md:text-sm text-foreground/60">
                Already have an account?{" "}
                <Link href="/login" className="text-primary font-medium hover:underline ml-1">
                  Sign In
                </Link>
              </p>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}