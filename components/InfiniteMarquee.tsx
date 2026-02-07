"use client";

import { motion } from "framer-motion";

export default function InfiniteMarquee() {
    return (
        <div className="relative w-full overflow-hidden bg-transparent py-6 border-y border-white/10">
            <motion.div
                className="flex whitespace-nowrap"
                animate={{
                    x: [0, -2000],
                }}
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 25,
                        ease: "linear",
                    },
                }}
            >
                {[...Array(20)].map((_, i) => (
                    <span
                        key={i}
                        className="inline-block px-8 text-6xl md:text-8xl font-black tracking-tighter text-white/5"
                    >
                        KeebX
                    </span>
                ))}
            </motion.div>
        </div>
    );
}
