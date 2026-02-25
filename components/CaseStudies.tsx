"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, TrendingUp, DollarSign, Target } from "lucide-react";

const cases = [
    {
        category: "E-Commerce",
        title: "Fashion Brand Scales to $500K/Month",
        description: "Full-funnel overhaul resulting in 380% revenue growth and a 42% reduction in customer acquisition cost.",
        metrics: [
            { label: "Revenue", value: "+380%", icon: <TrendingUp className="w-4 h-4" /> },
            { label: "CAC", value: "-42%", icon: <DollarSign className="w-4 h-4" /> },
            { label: "ROAS", value: "8.2x", icon: <Target className="w-4 h-4" /> }
        ],
        image: "bg-blue-600/20"
    },
    {
        category: "B2B SaaS",
        title: "SaaS Startup Reaches 1,000 Paid Users",
        description: "Built a demand-gen engine from scratch involving SEO, LinkedIn ads, and an inbound content machine.",
        metrics: [
            { label: "Organic", value: "+120%", icon: <TrendingUp className="w-4 h-4" /> },
            { label: "Pipeline", value: "4.2x", icon: <DollarSign className="w-4 h-4" /> },
            { label: "LTV", value: "+15%", icon: <Target className="w-4 h-4" /> }
        ],
        image: "bg-indigo-600/20"
    },
    {
        category: "Local Service",
        title: "Law Firm Books Out 3 Months Advance",
        description: "Restructured ad accounts and built a conversion-first landing page with advanced attribution tracking.",
        metrics: [
            { label: "Leads", value: "+210%", icon: <TrendingUp className="w-4 h-4" /> },
            { label: "CPL", value: "$38", icon: <DollarSign className="w-4 h-4" /> },
            { label: "ROI", value: "14x", icon: <Target className="w-4 h-4" /> }
        ],
        image: "bg-cyan-600/20"
    }
];

const CaseStudies = () => {
    return (
        <section className="py-24 bg-black" id="results">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-blue-500 font-bold uppercase tracking-wider mb-4">Case Studies</h2>
                        <h3 className="text-4xl md:text-5xl font-black text-white mb-6">
                            Proven Results <br />
                            <span className="text-gray-500">For Modern Businesses</span>
                        </h3>
                    </div>
                    <button className="text-white font-bold flex items-center group">
                        View All Success Stories
                        <ExternalLink className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {cases.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden group hover:border-blue-500/30 transition-all flex flex-col"
                        >
                            <div className={`h-48 ${item.image} relative flex items-center justify-center`}>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                <span className="bg-black/40 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/10 relative z-10">
                                    {item.category}
                                </span>
                            </div>
                            <div className="p-8 flex-grow flex flex-col">
                                <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                                    {item.title}
                                </h4>
                                <p className="text-gray-400 mb-8 line-clamp-3">
                                    {item.description}
                                </p>

                                <div className="mt-auto grid grid-cols-3 gap-4 pt-6 border-t border-white/5">
                                    {item.metrics.map((metric, i) => (
                                        <div key={i} className="text-center">
                                            <div className="text-blue-500 font-bold text-xl flex items-center justify-center gap-1">
                                                {metric.value}
                                            </div>
                                            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">
                                                {metric.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudies;
