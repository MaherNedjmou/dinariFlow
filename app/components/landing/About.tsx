import { Play, CircleAlert } from "lucide-react";
import Image from "next/image";
import about_pic from "@/public/about_pic.png";

export default function About() {
  return (
    <section className="w-full bg-purple-50 py-24 overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT — IMAGE WITH SOFT SHAPES */}
        <div className="flex-1 relative">
          {/* Gradient Blobs */}
          <div className="absolute top-20 -right-40 w-64 h-64 bg-primary/30 rounded-full blur-3xl"></div>

          {/* Image Wrapper */}
          <div className="relative z-10 w-full">

            {/* Image */}
            <Image 
              src={about_pic} 
              alt="About DinariFlow" 
              className="w-full h-full object-cover" 
            />

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition">
                <Play className="w-6 h-6 text-primary fill-primary ml-1" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT — TEXT CONTENT */}
        <div className="flex-1 space-y-8">

          {/* Title Badge */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <CircleAlert className="w-5 h-5 fill-white" />
            </div>
            <span className="text-foreground/70 font-medium tracking-wide uppercase text-sm">
              About DinariFlow
            </span>
          </div>

          {/* Main Title */}
          <h2 className="text-5xl font-semibold leading-tight text-foreground">
            Take Control of Your Money<br />
            With <span className="text-primary">DinariFlow</span>
          </h2>

          {/* Description */}
          <p className="text-lg text-foreground/75 max-w-xl leading-relaxed">
            DinariFlow is your personal finance assistant, helping you track expenses,
            follow your income, understand your spending patterns, and stay in control.
            Built for simplicity, clarity, and everyday use.
          </p>

          {/* Tabs */}
          <div className="flex border-b border-foreground/10">
            <button className="px-8 py-4 text-white bg-primary font-semibold border-b-4 border-primary">
              YOUR FINANCE TOOL
            </button>
            <button className="px-8 py-4 text-foreground/60 border-2 hover:text-primary transition">
              EASY TO USE
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
