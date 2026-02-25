"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Sarah Rodriguez",
        role: "CEO, BrightNest Interiors",
        text: "GrowthX didn't just run our ads — they transformed our entire marketing operation. Within 6 months, lead volume grew by 250% while our cost per lead dropped by 30%.",
        avatar: "SR",
        highlight: true
    },
    {
        name: "James Mitchell",
        role: "Founder, CloudPilot SaaS",
        text: "Switched from another agency and the difference is night and day. GrowthX speaks in ROI, not impressions. Best investment we've made this year.",
        avatar: "JM"
    },
    {
        name: "Aisha Patel",
        role: "Owner, Patel Legal Group",
        text: "Within 3 months, our organic traffic tripled and we started getting inbound leads we never thought possible for our local market.",
        avatar: "AP"
    },
    {
        name: "Thomas Wright",
        role: "Director, Wright Auto Group",
        text: "They delivered a 14× return on our ad spend. I was skeptical of the ROI guarantee, but they made it real. Reporting is crystal clear.",
        avatar: "TW"
    },
    {
        name: "Lena Kowalski",
        role: "Co-Founder, HealthTrack App",
        text: "The strategic clarity is unmatched. They built a marketing roadmap that perfectly aligned with our 2-year business plan.",
        avatar: "LK"
    }
];

const Testimonials = () => {
    return (
        <section className="py-24 bg-black relative overflow-hidden" id="testimonials">
            {/* Background Decor */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/5 blur-[120px] -z-10 rounded-full"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-blue-500 font-bold uppercase tracking-wider mb-4">Testimonials</h2>
                    <h3 className="text-4xl md:text-5xl font-black text-white mb-6">
                        Trusted By Founders <br />
                        <span className="text-gray-500">Around The Globe</span>
                    </h3>
                </div>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`break-inside-avoid p-8 rounded-3xl border transition-all ${t.highlight
                                    ? "bg-blue-600/5 border-blue-500/30 shadow-[0_0_30px_rgba(37,99,235,0.1)]"
                                    : "bg-white/[0.03] border-white/10 hover:border-white/20"
                                }`}
                        >
                            <div className="flex mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-blue-500 text-blue-500" />
                                ))}
                            </div>
                            <div className="relative mb-6">
                                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-white/5" />
                                <p className="text-gray-300 text-lg leading-relaxed relative z-10 italic">
                                    "{t.text}"
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="text-white font-bold">{t.name}</div>
                                    <div className="text-gray-500 text-sm">{t.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
