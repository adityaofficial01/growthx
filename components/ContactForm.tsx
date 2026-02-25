"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const ContactForm = () => {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        // Simulate API call
        setTimeout(() => {
            setStatus("success");
        }, 1500);
    };

    if (status === "success") {
        return (
            <div className="bg-white/[0.03] border border-blue-500/30 rounded-[32px] p-12 text-center">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(37,99,235,0.4)]">
                    <CheckCircle2 size={40} className="text-white" />
                </div>
                <h3 className="text-3xl font-black text-white mb-4">You're All Set!</h3>
                <p className="text-gray-400 text-lg mb-8">
                    A senior GrowthX strategist will reach out within 24 hours to confirm your slot. Check your inbox for a pre-call questionnaire.
                </p>
                <button
                    onClick={() => setStatus("idle")}
                    className="text-blue-500 font-bold hover:underline"
                >
                    Send another message
                </button>
            </div>
        );
    }

    return (
        <section className="py-24 bg-black" id="contact">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    <div>
                        <h2 className="text-blue-500 font-bold uppercase tracking-wider mb-4 text-left">Get In Touch</h2>
                        <h3 className="text-4xl md:text-5xl font-black text-white mb-8 text-left leading-tight">
                            Let's Build Your <br />
                            <span className="text-gray-500">Growth Strategy</span>
                        </h3>
                        <p className="text-gray-400 text-lg mb-12 text-left leading-relaxed">
                            Stop burning budget on "hope." Book your free strategy call and get a custom roadmap for your business.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-center gap-4 text-white">
                                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-blue-500">
                                    <CheckCircle2 size={24} />
                                </div>
                                <div>
                                    <div className="font-bold">45-Minute Consultation</div>
                                    <div className="text-gray-500 text-sm">Deep dive into your current marketing</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-white">
                                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-blue-500">
                                    <AlertCircle size={24} />
                                </div>
                                <div>
                                    <div className="font-bold">Zero Pressure</div>
                                    <div className="text-gray-500 text-sm">Actionable advice whether you hire us or not</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="bg-white/[0.03] border border-white/10 rounded-[32px] p-8 md:p-12 space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-400 ml-1">First Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="John"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-400 ml-1">Last Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Smith"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-400 ml-1">Work Email</label>
                            <input
                                type="email"
                                required
                                placeholder="john@company.com"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:outline-none transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-400 ml-1">Business Name</label>
                            <input
                                type="text"
                                required
                                placeholder="Acme Inc."
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:outline-none transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-400 ml-1">Monthly Marketing Budget</label>
                            <select className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:outline-none transition-all appearance-none">
                                <option>$0 - $5,000</option>
                                <option>$5,000 - $15,000</option>
                                <option>$15,000 - $50,000</option>
                                <option>$50,000+</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-400 ml-1">How can we help?</label>
                            <textarea
                                rows={4}
                                required
                                placeholder="Tell us about your biggest challenge..."
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:outline-none transition-all resize-none"
                            ></textarea>
                        </div>

                        <button
                            disabled={status === "loading"}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-2 group shadow-[0_4px_20px_rgba(37,99,235,0.4)]"
                        >
                            {status === "loading" ? (
                                <Loader2 className="animate-spin" />
                            ) : (
                                <>
                                    Book Free Strategy Call
                                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </>
                            )}
                        </button>
                        <p className="text-center text-[10px] text-gray-600 uppercase font-black tracking-widest">
                            🔒 100% Confidential. No Spam Ever.
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;
