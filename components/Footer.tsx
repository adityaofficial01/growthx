"use client";

import React from "react";
import Link from "next/link";
import { Rocket, Twitter, Linkedin, Instagram, Github } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-black border-t border-white/5 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center space-x-2 mb-8 group">
                            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
                                <Rocket className="text-white w-6 h-6" />
                            </div>
                            <span className="text-2xl font-black text-white">GrowthX</span>
                        </Link>
                        <p className="text-gray-500 leading-relaxed mb-8">
                            Data-driven marketing for ambitious businesses that refuse to settle for average. Your growth is our only KPI.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"><Twitter size={20} /></Link>
                            <Link href="#" className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"><Linkedin size={20} /></Link>
                            <Link href="#" className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"><Instagram size={20} /></Link>
                            <Link href="#" className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"><Github size={20} /></Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Services</h4>
                        <ul className="space-y-4">
                            <li><Link href="#services" className="text-gray-500 hover:text-blue-500 transition-colors">Performance Marketing</Link></li>
                            <li><Link href="#services" className="text-gray-500 hover:text-blue-500 transition-colors">SEO Growth</Link></li>
                            <li><Link href="#services" className="text-gray-500 hover:text-blue-500 transition-colors">Conversion Audits</Link></li>
                            <li><Link href="#services" className="text-gray-500 hover:text-blue-500 transition-colors">Email Automation</Link></li>
                            <li><Link href="#services" className="text-gray-500 hover:text-blue-500 transition-colors">Data Analytics</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Company</h4>
                        <ul className="space-y-4">
                            <li><Link href="#results" className="text-gray-500 hover:text-blue-500 transition-colors">Success Stories</Link></li>
                            <li><Link href="#testimonials" className="text-gray-500 hover:text-blue-500 transition-colors">Client Reviews</Link></li>
                            <li><Link href="#pricing" className="text-gray-500 hover:text-blue-500 transition-colors">Pricing Plans</Link></li>
                            <li><Link href="#faq" className="text-gray-500 hover:text-blue-500 transition-colors">FAQ</Link></li>
                            <li><Link href="#contact" className="text-gray-500 hover:text-blue-500 transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Legal</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-gray-500 hover:text-blue-500 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-blue-500 transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-blue-500 transition-colors">Cookie Policy</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-blue-500 transition-colors">ROI Guarantee Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-600 text-sm italic">
                        © 2026 GrowthX Agency. Built for velocity.
                    </p>
                    <div className="flex items-center gap-6 text-xs font-bold text-gray-700 uppercase tracking-[0.2em]">
                        <span>Designed for conversion</span>
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                        <span>Powered by Data</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
