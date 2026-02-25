"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Clock } from "lucide-react";

const FinalCTA = () => {
    return (
        <section className="py-24 bg-black relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="relative bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[48px] p-8 md:p-20 text-center overflow-hidden shadow-[0_0_80px_rgba(37,99,235,0.3)]"
                >
                    {/* Urgency Badge */}
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm font-bold mb-10 border border-white/20">
                        <Clock className="w-4 h-4 text-blue-200" />
                        Only 3 Strategy Slots Left This Month
                    </div>

                    <h3 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
                        Ready To Turn Data <br />
                        Into Double-Digit Growth?
                    </h3>

                    <p className="max-w-2xl mx-auto text-blue-100 text-lg md:text-xl mb-12 leading-relaxed">
                        Get a <strong>Free Strategy Session</strong> and a personalized 90-day growth roadmap ($500 value). No pitch. Just a clear plan to scale.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <a
                            href="#contact"
                            className="w-full sm:w-auto px-10 py-5 bg-white text-blue-600 rounded-full font-black text-xl hover:scale-105 transition-all shadow-xl flex items-center justify-center group"
                        >
                            <Sparkles className="mr-2 w-6 h-6 animate-pulse" />
                            Claim My Free Call
                            <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>

                    <p className="mt-8 text-blue-200/80 text-sm font-medium">
                        * Limited availability for new clients during Q1 2026.
                    </p>

                    {/* Background Sparks */}
                    <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 blur-[100px] rounded-full"></div>
                        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-900/40 blur-[100px] rounded-full"></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FinalCTA;
