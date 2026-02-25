"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, X, ShieldCheck } from "lucide-react";

const plans = [
    {
        name: "Basic",
        price: "997",
        tagline: "Perfect for early-stage startups",
        features: [
            { text: "1 Core Marketing Channel", included: true },
            { text: "Monthly Strategy Call", included: true },
            { text: "Lead Generation Dashboard", included: true },
            { text: "Competitor Analysis", included: true },
            { text: "Priority Support", included: false },
            { text: "Custom Sales Funnels", included: false },
        ],
        highlight: false,
        cta: "Start Scaling"
    },
    {
        name: "Pro",
        price: "2,497",
        tagline: "The full growth engine",
        features: [
            { text: "Multi-Channel Ads (3)", included: true },
            { text: "Bi-Weekly Strategy Calls", included: true },
            { text: "Advanced Looker Report", included: true },
            { text: "Full Funnel Optimization", included: true },
            { text: "Email & SMS Automation", included: true },
            { text: "Priority Support (4hr)", included: true },
        ],
        highlight: true,
        cta: "Get Started Now"
    },
    {
        name: "Enterprise",
        price: "4,997",
        tagline: "White-glove growth partner",
        features: [
            { text: "Unlimited Channels", included: true },
            { text: "Weekly CEO/Strategist Calls", included: true },
            { text: "Custom KPI Dashboard", included: true },
            { text: "Full Website & CRO Audit", included: true },
            { text: "Dedicated Team Lead", included: true },
            { text: "Slack Connect Support", included: true },
        ],
        highlight: false,
        cta: "Contact for Demo"
    }
];

const PricingTable = () => {
    return (
        <section className="py-24 bg-black" id="pricing">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-blue-500 font-bold uppercase tracking-wider mb-4">Pricing</h2>
                    <h3 className="text-4xl md:text-5xl font-black text-white mb-6">
                        Invest In Growth, <br />
                        <span className="text-gray-500">Not Guesswork</span>
                    </h3>
                    <p className="max-w-2xl mx-auto text-gray-400 text-lg">
                        Choose the plan that fits your stage. All plans include our <strong>ROI Guarantee</strong>.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 items-stretch">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`p-10 rounded-[32px] flex flex-col relative border transition-all ${plan.highlight
                                    ? "bg-blue-600 border-blue-500 shadow-[0_20px_50px_rgba(37,99,235,0.3)] scale-105 z-10"
                                    : "bg-white/[0.03] border-white/10 hover:border-white/20"
                                }`}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-blue-600 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-8">
                                <h4 className={`text-2xl font-bold mb-2 ${plan.highlight ? "text-white" : "text-white"}`}>
                                    {plan.name}
                                </h4>
                                <p className={`text-sm ${plan.highlight ? "text-blue-100" : "text-gray-500"}`}>
                                    {plan.tagline}
                                </p>
                            </div>

                            <div className="mb-8">
                                <div className="flex items-baseline">
                                    <span className={`text-5xl font-black ${plan.highlight ? "text-white" : "text-white"}`}>
                                        ${plan.price}
                                    </span>
                                    <span className={`ml-2 text-lg ${plan.highlight ? "text-blue-100" : "text-gray-500"}`}>
                                        /mo
                                    </span>
                                </div>
                            </div>

                            <ul className="space-y-4 mb-10 flex-grow">
                                {plan.features.map((feat, i) => (
                                    <li key={i} className={`flex items-start text-sm ${!feat.included ? "text-gray-600" : (plan.highlight ? "text-white" : "text-gray-300")
                                        }`}>
                                        {feat.included ? (
                                            <Check className={`w-5 h-5 mr-3 shrink-0 ${plan.highlight ? "text-white" : "text-blue-500"}`} />
                                        ) : (
                                            <X className="w-5 h-5 mr-3 shrink-0 text-gray-700" />
                                        )}
                                        {feat.text}
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-4 rounded-2xl font-black transition-all ${plan.highlight
                                    ? "bg-white text-blue-600 hover:bg-gray-100"
                                    : "bg-blue-600 text-white hover:bg-blue-700"
                                }`}>
                                {plan.cta}
                            </button>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-2 text-gray-400 border border-white/5 bg-white/[0.02] px-6 py-3 rounded-2xl">
                        <ShieldCheck className="text-blue-500" size={20} />
                        <span className="text-sm">90-Day ROI Guarantee: We don't hit targets, we work free.</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PricingTable;
