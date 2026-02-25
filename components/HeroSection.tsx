"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, ShieldCheck, Zap, Users } from "lucide-react";

const HeroSection = () => {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-black text-white">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-900/20 blur-[120px] -z-10 rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-900/10 blur-[120px] -z-10 rounded-full"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-8"
                >
                    <span className="relative flex h-2 w-2 mr-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    Guaranteed ROI or We Work For Free
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]"
                >
                    Stop Guessing. <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-blue-600 to-indigo-400">
                        Start Growing.
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="max-w-2xl mx-auto text-xl text-gray-400 mb-10 leading-relaxed"
                >
                    GrowthX leverages data-science and performance marketing to scale small businesses and startups. We don't just run ads; we build revenue engines.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-16"
                >
                    <a
                        href="#contact"
                        className="group relative w-full sm:w-auto px-8 py-4 bg-blue-600 rounded-full text-white font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center overflow-hidden shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                    >
                        <span className="relative z-10 flex items-center">
                            Book Free Strategy Call
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </a>
                    <a
                        href="#results"
                        className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 rounded-full text-white font-bold text-lg hover:bg-white/10 transition-all"
                    >
                        View Case Studies
                    </a>
                </motion.div>

                {/* Trust Badges */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12 border-t border-white/5 max-w-4xl mx-auto"
                >
                    <div className="flex flex-col items-center">
                        <div className="flex items-center text-blue-500 mb-2">
                            <CheckCircle size={20} className="mr-2" />
                            <span className="text-2xl font-bold text-white">500+</span>
                        </div>
                        <p className="text-gray-500 text-sm">Businesses Scaled</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="flex items-center text-blue-500 mb-2">
                            <ShieldCheck size={20} className="mr-2" />
                            <span className="text-2xl font-bold text-white">4.9/5</span>
                        </div>
                        <p className="text-gray-500 text-sm">Client Satisfaction</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="flex items-center text-blue-500 mb-2">
                            <Zap size={20} className="mr-2" />
                            <span className="text-2xl font-bold text-white">3.2x</span>
                        </div>
                        <p className="text-gray-500 text-sm">Avg. Revenue Lift</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="flex items-center text-blue-500 mb-2">
                            <Users size={20} className="mr-2" />
                            <span className="text-2xl font-bold text-white">48hr</span>
                        </div>
                        <p className="text-gray-500 text-sm">Onboarding Speed</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
