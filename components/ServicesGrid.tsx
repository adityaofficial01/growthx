"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    BarChart3,
    Search,
    MousePointer2,
    Mail,
    TrendingUp,
    Share2,
    CheckCircle2
} from "lucide-react";

const services = [
    {
        title: "Performance Marketing",
        description: "Results-first campaigns that focus on the bottom line. No vanity metrics, just growth.",
        icon: <BarChart3 className="w-8 h-8 text-blue-500" />,
        bullets: ["Scaling $10k to $100k+", "Data-backed ad strategy", "ROAS-driven optimization"],
        color: "from-blue-500/20 to-transparent"
    },
    {
        title: "SEO & Organic Growth",
        description: "Rank for keywords that actually convert. Long-term authority built on data.",
        icon: <Search className="w-8 h-8 text-indigo-500" />,
        bullets: ["Technical SEO fixes", "Authority link building", "Conversion-led content"],
        color: "from-indigo-500/20 to-transparent"
    },
    {
        title: "Conversion Optimization",
        description: "Every pixel must earn its place. We turn more of your existing traffic into revenue.",
        icon: <MousePointer2 className="w-8 h-8 text-cyan-500" />,
        bullets: ["A/B landing page testing", "User journey mapping", "Friction point audit"],
        color: "from-cyan-500/20 to-transparent"
    },
    {
        title: "Paid Ads Management",
        description: "Stop burning money. Scientific ad testing and platform-native creative that works.",
        icon: <Share2 className="w-8 h-8 text-blue-400" />,
        bullets: ["Meta & Google ads", "Creative strategy", "Omni-channel scaling"],
        color: "from-blue-400/20 to-transparent"
    },
    {
        title: "Email Marketing & Automation",
        description: "Nurture leads on autopilot. Turn one-time buyers into lifetime customers.",
        icon: <Mail className="w-8 h-8 text-purple-500" />,
        bullets: ["Retention strategies", "Automated flow setup", "3x avg. email ROI"],
        color: "from-purple-500/20 to-transparent"
    },
    {
        title: "Marketing Analytics",
        description: "Know exactly where your next dollar comes from. Pure transparency in reporting.",
        icon: <TrendingUp className="w-8 h-8 text-emerald-500" />,
        bullets: ["Full-funnel attribution", "Live KPI dashboards", "Predictive modeling"],
        color: "from-emerald-500/20 to-transparent"
    }
];

const ServicesGrid = () => {
    return (
        <section className="py-24 bg-black text-white overflow-hidden" id="services">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-blue-500 font-bold uppercase tracking-wider mb-4">Our Services</h2>
                    <h3 className="text-4xl md:text-5xl font-black mb-6">
                        Everything You Need <br />
                        <span className="text-gray-500">To Scale At Velocity</span>
                    </h3>
                    <p className="max-w-2xl mx-auto text-gray-400 text-lg">
                        We don't just "do marketing." We engineer revenue systems that work while you sleep.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`p-8 rounded-3xl bg-white/[0.03] border border-white/10 relative overflow-hidden group hover:border-blue-500/50 transition-all`}
                        >
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} -rotate-45 blur-2xl group-hover:scale-150 transition-transform`}></div>

                            <div className="relative z-10">
                                <div className="mb-6 p-3 bg-white/5 rounded-2xl inline-block">
                                    {service.icon}
                                </div>
                                <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
                                <p className="text-gray-400 mb-6 leading-relaxed">
                                    {service.description}
                                </p>
                                <ul className="space-y-3">
                                    {service.bullets.map((bullet, i) => (
                                        <li key={i} className="flex items-center text-sm text-gray-300">
                                            <CheckCircle2 className="w-4 h-4 text-blue-500 mr-2" />
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesGrid;
