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
        
        {/* LEFT SIDE - Branding */}
        <div className="relative bg-linear-to-bl from-blue-50 via-blue-100 to-purple-50 p-12 flex flex-col justify-center overflow-hidden">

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
              Smarter Money.  
              <span className="text-primary block">Better Control.</span>
            </h1>

            {/* Description */}
            <p className="text-foreground/70 text-lg leading-relaxed max-w-md">
              Manage your expenses effortlessly with clean insights, simple inputs, 
              and powerful features designed to help you stay in control every day.
            </p>

            {/* Features List */}
            <div className="space-y-4 pt-2">
              {[
                "Track all expenses with one click",
                "Set monthly budgets and savings goals",
                "Get clear insights & spending charts",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-foreground/80">{item}</span>
                </div>
              ))}
            </div>

          </div>
        </div>


        {/* RIGHT SIDE - Login Form */}
        <div className="p-12 flex flex-col justify-center">
          
          <div className="space-y-8">
            
            {/* Header */}
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-foreground">Sign Up</h2>
              <p className="text-foreground/60">Create your account to get started</p>
            </div>

            {/* Form */}
            <div className="space-y-6">
              
              {/* Email Input */}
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

              {/* Password Input */}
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
                <p className="text-xs text-foreground/50">Use 8 or more characters with a mix of letters, numbers & symbols</p>
              </div>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-foreground/10"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-foreground/50">Or with</span>
                </div>
              </div>

              {/* Social Login Buttons */}
              
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-foreground/20 rounded-xl hover:bg-foreground/5 transition"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="text-sm font-medium">Google</span>
                </button>

              {/* Sign In Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-primary text-white font-semibold py-3 rounded-xl hover:bg-primary/90 transition"
              >
                Sign Up
              </button>

              {/* Sign Up Link */}
              <p className="text-center text-sm text-foreground/60">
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