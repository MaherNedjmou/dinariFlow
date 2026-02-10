import { Star, TrendingUp, Award } from "lucide-react";
import Image from "next/image";
import why_pic from "@/public/why_pic.png";

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-purple-50 py-24 overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT — TEXT CONTENT */}
        <div className="flex-1 space-y-8">

          {/* Title Badge */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <Star className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-foreground/70 font-medium tracking-wide uppercase text-sm">
              Why Choose DinariFlow
            </span>
          </div>

          {/* Main Title */}
          <h2 className="text-5xl font-semibold leading-tight text-foreground">
            Your Money, Managed Smarter<br />
            With <span className="text-primary">Zero Effort</span>
          </h2>

          {/* Description */}
          <p className="text-lg text-foreground/75 max-w-xl leading-relaxed">
            DinariFlow helps you understand where your money goes. 
            Track expenses effortlessly, get spending insights, and improve 
            your financial habits with a clean, simple, and intuitive experience.
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            
            {/* Feature 1 */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-bold text-foreground">
                  Smarter Spending
                </h3>
              </div>
              <p className="text-foreground/70 leading-relaxed">
                Visual analytics to understand, control, and optimize your financial habits.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-bold text-foreground">
                  Simple & Reliable
                </h3>
              </div>
              <p className="text-foreground/70 leading-relaxed">
                Built for clarity and speed : no complexity, just clean financial insight.
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT — IMAGE WITH SOFT SHAPES */}
        <div className="flex-1 relative">
          {/* Gradient Blobs */}
          <div className="absolute top-0 -right-16 w-64 h-64 bg-primary/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-16 -left-12 w-30 h-30 bg-primary/20 rounded-full blur-3xl"></div>

          {/* Image Wrapper */}
          <div className="relative z-10 w-full">

            {/* Image */}
            <Image 
              src={why_pic} 
              alt="About DinariFlow" 
              className="w-full h-full object-cover" 
            />

          </div>

        </div>
      </div>
    </section>
  );
}
