import { ArrowRight } from "lucide-react";
import Image from "next/image";
import hero_pic from "@/public/hero_pic.png";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="w-full bg-linear-to-b from-green-100 to-purple-50 py-24 overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT SIDE — TEXT */}
        <div className="flex-1 space-y-6">
          <span className="text-primary font-medium tracking-wide uppercase">
            Your Smart Finance Companion
          </span>

          <h1 className="text-5xl font-medium leading-tight text-foreground">
            Track Your Expenses Effortlessly<br />
            with <span className="bg-linear-to-r from-primary to-secondary text-transparent bg-clip-text">
              DinariFlow
            </span>
          </h1>

          <p className="text-lg text-foreground/80 max-w-lg">
            DinariFlow helps you take control of your daily spending with clear insights,
            automated tracking, and a clean dashboard, all designed for simplicity and ease.
          </p>

          <div className="flex gap-4 pt-4">
            <Link href="/signup" className="px-8 py-4 bg-primary text-white font-semibold rounded-2xl hover:bg-primary/90 transition flex items-center gap-2 group">
              Sign Up Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <button className="px-8 py-3 rounded-2xl text-lg border-2 border-foreground/10 hover:bg-foreground/5 transition">
              See How It Works
            </button>
          </div>
        </div>

        {/* RIGHT SIDE — ILLUSTRATION */}
        <div className="flex-1 relative">
          <div className="w-full overflow-hidden">
            <Image
              src={hero_pic}
              alt="Tracking expenses on smartphone"
              className="w-full h-full object-cover"
            />
          </div>

          {/* SOFT GRADIENT EFFECTS */}
          <div className="absolute -top-10 -right-10 w-60 h-60 bg-secondary/30 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary/20 blur-3xl rounded-full"></div>
        </div>

      </div>
    </section>
  );
}
