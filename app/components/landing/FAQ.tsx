"use client";

import { HelpCircle, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

const faqs = [
  {
    question: "What is DinariFlow and how does it work?",
    answer:
      "DinariFlow is a personal finance app that helps you track your daily expenses, manage your income, organize your debts, and understand where your money goes. You simply add your transactions, and the app automatically categorizes them and generates insights."
  },
  {
    question: "Is DinariFlow free to use?",
    answer:
      "Yes! DinariFlow offers a completely free version with all essential features including expense tracking, budget management, and history logs. Additional advanced features may be introduced later, but the core experience will always stay free."
  },
  {
    question: "How does DinariFlow keep my information secure?",
    answer:
      "Your data stays on your device and is never shared with third parties. DinariFlow uses local storage encryption, modern security practices, and optional biometric authentication to ensure your financial information stays private and safe."
  },
  {
    question: "Can I categorize my expenses?",
    answer:
      "Yes. DinariFlow automatically categorizes common expenses such as food, transport, bills, shopping, and more. You can also create custom categories to organize your money your own way."
  },
  {
    question: "Will DinariFlow help me save money?",
    answer:
      "Yes! DinariFlow gives you visual insights, daily reminders, and monthly summaries to help you understand your spending patterns. You can also set savings goals and track your progress."
  }
];


  const toggleFAQ = (index : number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="w-full bg-linear-to-t from-green-100 to-purple-50  py-24 overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl">

        {/* HEADER - CENTERED */}
        <div className="text-center space-y-6 mb-16">

          {/* Title Badge */}
          <div className="flex items-center gap-2 justify-center">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-white" />
            </div>
            <span className="text-foreground/70 font-medium tracking-wide uppercase text-sm">
              FAQ
            </span>
          </div>

          {/* Main Title */}
          <h2 className="text-5xl font-semibold leading-tight text-foreground">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>

        </div>

        {/* ACCORDION */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-foreground/10 rounded-xl overflow-hidden bg-background hover:border-primary/30 transition-colors"
            >
              {/* Question Button */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-foreground/5 transition-colors"
              >
                <span className="text-lg font-semibold text-foreground pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Answer Content */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-5 pt-2">
                  <p className="text-foreground/70 leading-relaxed">
                    {faq.answer}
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