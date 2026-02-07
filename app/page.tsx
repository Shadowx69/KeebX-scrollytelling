"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import KeyboardExplode from "@/components/KeyboardExplode";
import InfiniteMarquee from "@/components/InfiniteMarquee";
import { useRef } from "react";

export default function Home() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Calculate opacity for each text section based on scroll position
    const heroOpacity = useTransform(scrollYProgress, [0, 0.15, 0.2], [1, 1, 0]);
    const keycapsOpacity = useTransform(scrollYProgress, [0.2, 0.25, 0.4, 0.45], [0, 1, 1, 0]);
    const switchesOpacity = useTransform(scrollYProgress, [0.45, 0.5, 0.65, 0.7], [0, 1, 1, 0]);
    const gasketOpacity = useTransform(scrollYProgress, [0.7, 0.75, 0.9, 0.95], [0, 1, 1, 0]);

    return (
        <>
            {/* Scrollytelling Section */}
            <div
                id="scroll-container"
                ref={containerRef}
                className="relative bg-charcoal"
                style={{ height: "400vh" }}
            >
                {/* Sticky Canvas Background */}
                <KeyboardExplode />

                {/* Text Overlays - Clean Solid Colors */}

                {/* Hero Section - 0% */}
                <motion.div
                    style={{ opacity: heroOpacity }}
                    className="fixed inset-0 flex flex-col items-center justify-center text-center pointer-events-none z-10"
                >
                    <div className="backdrop-blur-md bg-black/50 px-12 py-8 rounded-2xl border border-white/20">
                        <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-4 text-white drop-shadow-2xl">
                            Keeb X.
                        </h1>
                        <p className="text-2xl md:text-4xl font-light tracking-wide text-cyan-400">
                            End Game.
                        </p>
                        <p className="text-sm md:text-base font-mono text-gray-300 mt-4 max-w-md px-4">
                            The last keyboard you&apos;ll ever buy.
                        </p>
                    </div>
                </motion.div>

                {/* Keycaps Section - 25% - Purple theme */}
                <motion.div
                    style={{ opacity: keycapsOpacity }}
                    className="fixed top-1/4 left-8 md:left-16 max-w-sm pointer-events-none z-10"
                >
                    <div className="backdrop-blur-md bg-purple-600/30 p-6 rounded-xl border-2 border-purple-400/50 shadow-2xl shadow-purple-500/30">
                        <h2 className="text-4xl md:text-6xl font-bold mb-3 text-white drop-shadow-lg">
                            Double-Shot PBT.
                        </h2>
                        <p className="font-mono text-sm md:text-base text-purple-100 leading-relaxed">
                            Oil-resistant. Crisp legends.<br />
                            1.5mm thick for pure durability.
                        </p>
                    </div>
                </motion.div>

                {/* Switches Section - 50% - Cyan theme */}
                <motion.div
                    style={{ opacity: switchesOpacity }}
                    className="fixed top-1/3 right-8 md:right-16 max-w-sm text-right pointer-events-none z-10"
                >
                    <div className="backdrop-blur-md bg-cyan-600/30 p-6 rounded-xl border-2 border-cyan-400/50 shadow-2xl shadow-cyan-500/30">
                        <h2 className="text-4xl md:text-6xl font-bold mb-3 text-white drop-shadow-lg">
                            Lubed Linear Switches.
                        </h2>
                        <p className="font-mono text-sm md:text-base text-cyan-100 leading-relaxed">
                            50g actuation force.<br />
                            Gold-plated springs.<br />
                            Zero scratch, pure glide.
                        </p>
                    </div>
                </motion.div>

                {/* Gasket Mount Section - 75% - Gold theme */}
                <motion.div
                    style={{ opacity: gasketOpacity }}
                    className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center max-w-2xl pointer-events-none z-10 px-4"
                >
                    <div className="backdrop-blur-md bg-orange-600/30 p-8 rounded-2xl border-2 border-orange-400/50 shadow-2xl shadow-orange-500/30">
                        <h2 className="text-5xl md:text-7xl font-black mb-4 tracking-tight text-white drop-shadow-lg">
                            Gasket Mounted.
                        </h2>
                        <p className="font-mono text-sm md:text-lg text-orange-100 leading-relaxed">
                            Poron foam layers isolate vibration.<br />
                            Delivers that signature deep &quot;thock&quot; sound profile.<br />
                            <span className="text-orange-200">Premium flex. Zero ping.</span>
                        </p>
                    </div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    style={{ opacity: heroOpacity }}
                    className="fixed bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-none z-10"
                >
                    <div className="flex flex-col items-center gap-2 animate-bounce">
                        <p className="font-mono text-xs text-cyan-400 uppercase tracking-widest drop-shadow-lg">
                            Scroll to Explore
                        </p>
                        <svg
                            className="w-6 h-6 text-cyan-400 drop-shadow-lg"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                        </svg>
                    </div>
                </motion.div>
            </div>

            {/* Infinite Marquee */}
            <InfiniteMarquee />

            {/* Main Content Sections with Unified Animated Golden Gradient */}
            <div className="relative bg-charcoal text-white overflow-hidden">

                {/* Single Unified Animated Golden Gradient Background */}
                <div className="fixed inset-0 opacity-10 pointer-events-none z-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-600/40 via-yellow-600/30 to-orange-500/40 animate-gradient"></div>
                </div>

                {/* Technical Specs Section */}
                <section className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-5xl md:text-7xl font-black mb-16 text-center text-white">
                            Technical Specs
                        </h2>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    title: "Layout",
                                    spec: "75% Compact",
                                    detail: "82 Keys with Function Row",
                                    color: "purple"
                                },
                                {
                                    title: "Connectivity",
                                    spec: "Tri-Mode",
                                    detail: "USB-C / Bluetooth 5.1 / 2.4GHz",
                                    color: "cyan"
                                },
                                {
                                    title: "Battery",
                                    spec: "4000mAh",
                                    detail: "Up to 200 hours wireless",
                                    color: "orange"
                                },
                                {
                                    title: "Case Material",
                                    spec: "CNC Aluminum",
                                    detail: "6063 Aerospace Grade",
                                    color: "gray"
                                },
                                {
                                    title: "Weight",
                                    spec: "1.8kg",
                                    detail: "Premium heft, zero flex",
                                    color: "purple"
                                },
                                {
                                    title: "RGB",
                                    spec: "Per-Key",
                                    detail: "16.8M colors, QMK/VIA",
                                    color: "cyan"
                                }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: i * 0.1 }}
                                    viewport={{ once: true }}
                                    className={`backdrop-blur-sm bg-${item.color}-600/20 p-8 rounded-xl border-2 border-${item.color}-400/40 hover:border-${item.color}-400/60 hover:scale-105 transition-all duration-300`}
                                >
                                    <h3 className="text-xl font-mono text-gray-400 mb-2">{item.title}</h3>
                                    <p className={`text-3xl font-black mb-2 text-${item.color}-300`}>{item.spec}</p>
                                    <p className="text-sm text-gray-300 font-mono">{item.detail}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </section>

                {/* Sound Profile Section */}
                <section className="relative py-24 px-6 md:px-12 z-10">

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative max-w-4xl mx-auto text-center"
                    >
                        <h2 className="text-5xl md:text-7xl font-black mb-8 text-white">
                            The Signature Thock
                        </h2>
                        <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
                            Meticulously engineered for that deep, satisfying sound. Every keystroke is a symphony of precision.
                        </p>

                        <div className="grid md:grid-cols-2 gap-6 text-left">
                            <div className="backdrop-blur-sm bg-purple-600/20 p-6 rounded-xl border-2 border-purple-400/40">
                                <h3 className="text-2xl font-bold mb-3 text-purple-300">Acoustic Dampening</h3>
                                <ul className="space-y-2 font-mono text-sm text-gray-300">
                                    <li>• Poron foam case liner</li>
                                    <li>• PE foam between PCB & plate</li>
                                    <li>• Switch pads for each socket</li>
                                    <li>• Silicone dampening strips</li>
                                </ul>
                            </div>

                            <div className="backdrop-blur-sm bg-cyan-600/20 p-6 rounded-xl border-2 border-cyan-400/40">
                                <h3 className="text-2xl font-bold mb-3 text-cyan-300">Resonance Tuning</h3>
                                <ul className="space-y-2 font-mono text-sm text-gray-300">
                                    <li>• Gasket-mounted plate</li>
                                    <li>• Brass weight for low-end</li>
                                    <li>• Aluminum case for clarity</li>
                                    <li>• Hand-lubed stabilizers</li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </section>

                {/* Community Section */}
                <section className="relative py-24 px-6 md:px-12">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="max-w-6xl mx-auto"
                    >
                        <h2 className="text-5xl md:text-7xl font-black mb-16 text-center text-white">
                            Join 50,000+ Enthusiasts
                        </h2>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    quote: "This is peak keyboard. The sound profile is unmatched.",
                                    author: "@keebfanatic",
                                    color: "cyan"
                                },
                                {
                                    quote: "Finally, a board that lives up to the hype. Worth every penny.",
                                    author: "@mech_master",
                                    color: "purple"
                                },
                                {
                                    quote: "The build quality is insane. You can feel the premium materials.",
                                    author: "@thock_queen",
                                    color: "orange"
                                }
                            ].map((testimonial, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.6, delay: i * 0.1 }}
                                    viewport={{ once: true }}
                                    className={`backdrop-blur-sm bg-${testimonial.color}-600/15 p-6 rounded-xl border-2 border-${testimonial.color}-400/30`}
                                >
                                    <p className="text-lg mb-4 text-gray-200 italic">&quot;{testimonial.quote}&quot;</p>
                                    <p className={`font-mono text-sm text-${testimonial.color}-400`}>— {testimonial.author}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </section>

                {/* Pre-Order Section */}
                <section className="relative py-32 px-6 md:px-12 z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative max-w-4xl mx-auto text-center"
                    >
                        <div className="inline-block px-4 py-1 bg-cyan-600/30 border-2 border-cyan-400/50 rounded-full mb-6">
                            <p className="font-mono text-sm text-cyan-300 tracking-widest uppercase">
                                Pre-order Batch 1
                            </p>
                        </div>

                        <h2 className="text-6xl md:text-8xl font-black mb-6 text-white">
                            Ready to Ascend?
                        </h2>
                        <p className="text-xl md:text-2xl text-gray-300 mb-12">
                            Join Batch 1. Only 500 units available.
                        </p>

                        <button className="px-16 py-6 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-2xl rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-cyan-600/50 hover:shadow-cyan-500/70 mb-4 border-2 border-cyan-400/30">
                            Reserve Your Keeb X — $399
                        </button>

                        <p className="font-mono text-sm text-gray-500 mt-6">
                            Ships Q3 2026 • 2-Year Warranty • 30-Day Return Policy
                        </p>
                    </motion.div>
                </section>

                {/* Footer */}
                <footer className="relative border-t border-white/10 py-12 px-6 md:px-12 z-10">
                    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
                        <div>
                            <h3 className="text-2xl font-black mb-4 text-white">Keeb X</h3>
                            <p className="text-sm text-gray-400 font-mono">The last keyboard you&apos;ll ever buy.</p>
                        </div>

                        <div>
                            <h4 className="font-bold mb-3 text-gray-300">Product</h4>
                            <ul className="space-y-2 text-sm text-gray-500 font-mono">
                                <li><a href="#" className="hover:text-cyan-400 transition-colors">Specs</a></li>
                                <li><a href="#" className="hover:text-cyan-400 transition-colors">Gallery</a></li>
                                <li><a href="#" className="hover:text-cyan-400 transition-colors">Sound Test</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold mb-3 text-gray-300">Support</h4>
                            <ul className="space-y-2 text-sm text-gray-500 font-mono">
                                <li><a href="#" className="hover:text-cyan-400 transition-colors">FAQ</a></li>
                                <li><a href="#" className="hover:text-cyan-400 transition-colors">Warranty</a></li>
                                <li><a href="#" className="hover:text-cyan-400 transition-colors">Contact</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold mb-3 text-gray-300">Community</h4>
                            <ul className="space-y-2 text-sm text-gray-500 font-mono">
                                <li><a href="#" className="hover:text-cyan-400 transition-colors">Discord</a></li>
                                <li><a href="#" className="hover:text-cyan-400 transition-colors">Reddit</a></li>
                                <li><a href="#" className="hover:text-cyan-400 transition-colors">Instagram</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center">
                        <p className="text-xs text-gray-600 font-mono">© 2026 Keeb X. All rights reserved. Built for enthusiasts, by enthusiasts.</p>
                    </div>
                </footer>
            </div>
        </>
    );
}
