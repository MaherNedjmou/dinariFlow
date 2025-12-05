import { Play } from "lucide-react";

export default function MassroufiSection() {
  return (
    <section className="w-full bg-background py-24 overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT — IMAGE WITH SOFT SHAPES */}
        <div className="flex-1 relative">
          {/* Gradient Blobs */}
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-primary/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-16 -left-12 w-56 h-56 bg-secondary/30 rounded-full blur-3xl"></div>

          {/* Image Wrapper */}
          <div className="relative z-10 w-full aspect-4/3">
            <img
              src="https://images.unsplash.com/photo-1579621970881-01c4582c4e7b?w=800"
              alt="Tracking expenses on smartphone"
              className="w-full h-full object-cover rounded-[40%_60%_60%_40%/50%_50%_50%_50%] shadow-2xl"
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
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z" />
              </svg>
            </div>
            <span className="text-foreground/70 font-medium tracking-wide uppercase text-sm">
              About Massroufi
            </span>
          </div>

          {/* Main Title */}
          <h2 className="text-5xl font-bold leading-tight text-foreground">
            Take Control of Your Spending<br />
            With <span className="text-primary">Massroufi</span>
          </h2>

          {/* Description */}
          <p className="text-lg text-foreground/75 max-w-xl leading-relaxed">
            Massroufi helps you organize your expenses by category, follow your salary,
            monitor your spending behavior, and set personal savings goals — all in a
            beautifully simple dashboard.
          </p>

          {/* Tabs */}
          <div className="flex border-b border-foreground/10">
            <button className="px-8 py-4 text-white bg-primary font-semibold border-b-4 border-primary ">
              YOUR FINANCE TOOL
            </button>
            <button className="px-8 py-4 text-foreground/60 border-2 hover:text-primary transition">
              EASY TO USE
            </button>
          </div>

          {/* Content Group */}
          <div className="flex gap-6 items-start pt-4">
            
            {/* Image */}
            <div className="w-48 h-48 rounded-xl overflow-hidden shadow-lg shrink-0">
              <img
                src="https://images.unsplash.com/photo-1554224155-1696413565d3?w=400"
                alt="Modern finance tracking"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Text */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">
                Simple, Smart & Built For Everyone
              </h3>

              <p className="text-foreground/70 leading-relaxed">
                No complicated tools. No confusing charts.
                Massroufi gives you a clean and intuitive way to track every dinar,
                stay aware of your habits, and plan ahead.
              </p>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
