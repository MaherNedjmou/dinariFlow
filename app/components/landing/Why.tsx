import { Star, TrendingUp, Award } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-background py-24 overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT — TEXT CONTENT */}
        <div className="flex-1 space-y-8">

          {/* Title Badge */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <Star className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-foreground/70 font-medium tracking-wide uppercase text-sm">
              Why Choose Massroufi
            </span>
          </div>

          {/* Main Title */}
          <h2 className="text-5xl font-bold leading-tight text-foreground">
            Your Money, Managed Smarter<br />
            With <span className="text-primary">Zero Effort</span>
          </h2>

          {/* Description */}
          <p className="text-lg text-foreground/75 max-w-xl leading-relaxed">
            Massroufi helps you understand where your money goes. 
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
                Built for clarity and speed — no complexity, just clean financial insight.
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
          <div className="relative z-10 w-full aspect-4/3">
            <img
              src="https://images.unsplash.com/photo-1605902711622-cfb43c44367f?w=900"
              alt="Financial planning"
              className="w-full h-full object-cover rounded-[40%_60%_60%_40%/50%_50%_50%_50%] shadow-2xl"
            />

            {/* Stats Badge */}
            <div className="absolute top-4 right-4 w-28 h-28 bg-primary rounded-full flex flex-col items-center justify-center shadow-2xl">
              <span className="text-3xl font-bold text-white">4.9★</span>
              <span className="text-xs text-white/90">User Rating</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
