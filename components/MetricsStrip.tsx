"use client";

import React from "react";
import { motion } from "framer-motion";

const MetricsStrip = () => {
    const metrics = [
        { label: "Total Ad Spend Managed", value: "$48M+" },
        { label: "Average ROI Increase", value: "320%" },
        { label: "Total Leads Generated", value: "1.2M" },
        { label: "Active Scaling Clients", value: "500+" },
    ];

    return (
        <section className="py-20 bg-black relative">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-900/50 to-transparent"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {metrics.map((metric, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="text-center group"
                        >
                            <div className="text-4xl md:text-5xl font-black text-white mb-2 group-hover:text-blue-500 transition-colors">
                                {metric.value}
                            </div>
                            <div className="text-gray-500 text-sm font-medium uppercase tracking-wider">
                                {metric.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-900/50 to-transparent"></div>
        </section>
    );
};

export default MetricsStrip;
