"use client";

import { Mail, Phone, MapPin} from "lucide-react";
import Image from "next/image";
import logo_icon from "@/public/logo_icon.png";
import Link from "next/link";

export default function Footer() {
  const date = new Date();

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 50;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="w-full relative">
      
      {/* Wave SVG - positioned at top of footer */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none ">
        <svg 
          className="relative block w-full h-20 md:h-[120px]" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path 
            fill="#DCFBE7" 
            fillOpacity="1" 
            d="M0,256L34.3,245.3C68.6,235,137,213,206,213.3C274.3,213,343,235,411,250.7C480,267,549,277,617,240C685.7,203,754,117,823,106.7C891.4,96,960,160,1029,170.7C1097.1,181,1166,139,1234,112C1302.9,85,1371,75,1406,69.3L1440,64L1440,0L1405.7,0C1371.4,0,1303,0,1234,0C1165.7,0,1097,0,1029,0C960,0,891,0,823,0C754.3,0,686,0,617,0C548.6,0,480,0,411,0C342.9,0,274,0,206,0C137.1,0,69,0,34,0L0,0Z"
          ></path>
        </svg>
      </div>

      {/* Footer Content */}
      <div className="bg-linear-to-br from-gray-800 via-slate-800 to-gray-800 pt-20">
        <div className="container mx-auto px-6 py-16">

          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            
            {/* Brand Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Image src={logo_icon} alt="Logo Icon" className="w-12 h-12" />
                <h3 className="text-4xl font-semibold text-white">DinariFlow</h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Take control of your spending and achieve your financial goals with our simple and intuitive expense tracker.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <button 
                    onClick={() => scrollToSection('hero')}
                    className="text-gray-300 hover:text-primary transition text-sm cursor-pointer"
                  >
                    Home 
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('features')}
                    className="text-gray-300 hover:text-primary transition text-sm cursor-pointer"
                  >
                    Features
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('why')}
                    className="text-gray-300 hover:text-primary transition text-sm cursor-pointer"
                  >
                    Why Choose Us
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('faq')}
                    className="text-gray-300 hover:text-primary transition text-sm cursor-pointer"
                  >
                    FAQ
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Contact</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-gray-300 text-sm">
                  <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>contact@DinariFlow.dz</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-sm">
                  <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>+213 00 00 00 00</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-sm">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Constantine, Algeria</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Divider */}
          <div className="border-t border-white/10 pt-8 ">
            <p className="text-sm text-gray-400 text-center">
              &copy; {date.getFullYear()} DinariFlow. All rights reserved.
            </p>
            <p className="text-sm text-gray-400 text-center">
              Developed by&nbsp;
              <Link
                href="https://www.linkedin.com/in/mahernedjmou"
                target="_blank"
                className="text-primary hover:underline"
              >
                Maher Nedjmou
              </Link>
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}