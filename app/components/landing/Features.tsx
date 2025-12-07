import { ArrowRight, Wallet, BarChart3, Coins, TrendingUp } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: <Wallet className="w-8 h-8" />,
      title: "Track Your Expenses",
      description:
        "Easily record your daily spending and keep everything organized by category with a clean, intuitive interface.",
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Monthly Insights",
      description:
        "Visualize where your money goes each month with clear analytics, spending breakdowns, and smart summaries.",
    },
    {
      icon: <Coins className="w-8 h-8" />,
      title: "Set Savings Goals",
      description:
        "Define clear goals and follow your progress with beautiful tracking tools designed to motivate your saving habits.",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Salary & Balance System",
      description:
        "Add your monthly salary and let Massroufi automatically calculate remaining balance and spending limits.",
    },
  ];

  return (
    <section className="w-full relative bg-background">
      
      {/* Dark Gradient Section (CENTERED) */}
      <div className="w-[94%] mx-auto relative bg-linear-to-br from-gray-900 via-slate-900 to-gray-900 pt-24 pb-64 overflow-hidden rounded-3xl">
        <div className="px-6 max-w-6xl mx-auto relative z-10">

          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">

            <div className="space-y-4">
              {/* Badge */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                  </svg>
                </div>
                <span className="text-primary/70 font-semibold tracking-wide uppercase text-sm">
                  Key Features
                </span>
              </div>

              {/* Title */}
              <h2 className="text-5xl font-bold text-white leading-tight">
                Manage Your Money Smarter<br />
                With <span className="text-primary">Massroufi</span>
              </h2>
            </div>

            {/* Button */}
            <button className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition flex items-center gap-2 whitespace-nowrap">
              EXPLORE MORE <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>

      {/* Cards Section - Overlapping */}
      <div className="max-w-6xl mx-auto relative -mt-48 pb-24 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature, index) => (
            <div key={index} className="relative group">

              <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                
                {/* Icon Circle */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                  <div className="w-16 h-16 bg-linear-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <div className="absolute inset-0 w-16 h-16 bg-linear-to-br from-primary to-secondary rounded-full blur-xl opacity-50"></div>
                </div>

                {/* Card Content */}
                <div className="mt-12 flex-1 flex flex-col text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>

                  <p className="text-gray-600 mb-6 flex-1">
                    {feature.description}
                  </p>
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
