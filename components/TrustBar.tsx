"use client";

import React from "react";

const TrustBar = () => {
    const logos = [
        "Shopify", "HubSpot", "Stripe", "Notion", "Figma", "Slack", "Intercom", "Webflow"
    ];

    return (
        <section className="py-12 bg-black overflow-hidden border-y border-white/5">
            <div className="container mx-auto px-4 mb-6">
                <p className="text-center text-sm font-medium text-gray-500 uppercase tracking-widest">
                    Trusted by fast-growing companies worldwide
                </p>
            </div>
            <div className="flex overflow-hidden group">
                <div className="flex space-x-12 animate-marquee whitespace-nowrap py-4">
                    {[...logos, ...logos].map((logo, index) => (
                        <span
                            key={index}
                            className="text-2xl md:text-3xl font-bold text-gray-700 hover:text-gray-400 transition-colors cursor-default select-none"
                        >
                            {logo}
                        </span>
                    ))}
                </div>
            </div>
            <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
        </section>
    );
};

export default TrustBar;
