"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "How is the ROI guaranteed actually implemented?",
        answer: "During onboarding, we agree on specific 90-day benchmarks (leads, revenue, or ROAS) based on your past data and budget. If we don't meet these benchmarks after 90 days, our management fee is waived until we do."
    },
    {
        question: "How long are your contracts?",
        answer: "We offer month-to-month rolling agreements. We believe in earning your business every single month through results, not legal lock-ins."
    },
    {
        question: "How soon can I expect to see measurable results?",
        answer: "Paid advertising usually shows initial trends within 14 days. For SEO and organic growth, meaningful compounding usually starts at the 3-6 month mark."
    },
    {
        question: "Which industries do you specialize in?",
        answer: "We excel at B2B SaaS, E-commerce, High-Ticket Services (Legal, Medical, Finance), and high-growth Tech Startups."
    },
    {
        question: "What makes GrowthX different from a typical agency?",
        answer: "Most agencies focus on inputs (hours spent, ads run). We focus on outcomes (revenue, ROI). We embed ourselves as your data-driven growth partner, not just another vendor."
    }
];

const FAQAccordion = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 bg-black" id="faq">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-blue-500 font-bold uppercase tracking-wider mb-4">FAQ</h2>
                    <h3 className="text-4xl font-black text-white mb-6">
                        Questions? <br />
                        <span className="text-gray-500">We've Got Answers</span>
                    </h3>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.02]"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full p-6 text-left flex justify-between items-center transition-colors hover:bg-white/[0.03]"
                            >
                                <span className="text-lg font-bold text-white pr-8">
                                    {faq.question}
                                </span>
                                <span className="text-blue-500 shrink-0">
                                    {openIndex === index ? <Minus size={24} /> : <Plus size={24} />}
                                </span>
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQAccordion;
