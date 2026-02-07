"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL_FRAMES = 120; // Adjusted to 120 frames as user confirmed

export default function KeyboardExplode() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(0);
    const currentFrameRef = useRef(0);

    // Preload images
    useEffect(() => {
        const images: HTMLImageElement[] = [];
        let loadedCount = 0;

        // Load first 10 frames immediately for instant LCP
        const priorityFrames = 10;

        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new Image();
            const frameNumber = String(i + 1).padStart(3, "0"); // Start from 001 not 000
            img.src = `/frames/ezgif-frame-${frameNumber}.jpg`; // Correct filename pattern

            img.onload = () => {
                loadedCount++;
                setImagesLoaded(loadedCount);
            };

            images[i] = img;
        }

        imagesRef.current = images;
    }, []);

    // Handle scroll and render
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext("2d");
        if (!context) return;

        // Set canvas resolution for crisp rendering
        const updateCanvasSize = () => {
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();

            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;

            context.scale(dpr, dpr);
            canvas.style.width = `${rect.width}px`;
            canvas.style.height = `${rect.height}px`;
        };

        updateCanvasSize();
        window.addEventListener("resize", updateCanvasSize);

        let animationFrameId: number;

        const render = () => {
            const scrollContainer = document.getElementById("scroll-container");
            if (!scrollContainer) return;

            const scrollTop = window.scrollY;
            const maxScroll = scrollContainer.scrollHeight - window.innerHeight;
            const scrollFraction = Math.min(Math.max(scrollTop / maxScroll, 0), 1);

            // Map scroll to frame index
            const frameIndex = Math.floor(scrollFraction * (TOTAL_FRAMES - 1));

            // Only redraw if frame changed
            if (frameIndex !== currentFrameRef.current) {
                currentFrameRef.current = frameIndex;

                const img = imagesRef.current[frameIndex];
                if (img && img.complete) {
                    // Clear canvas
                    context.clearRect(0, 0, canvas.width, canvas.height);

                    // Calculate dimensions to fill canvas (cover behavior)
                    const canvasAspect = canvas.width / canvas.height;
                    const imgAspect = img.width / img.height;

                    let drawWidth = canvas.width;
                    let drawHeight = canvas.height;
                    let offsetX = 0;
                    let offsetY = 0;

                    // Cover: fill the entire canvas, crop if needed
                    if (canvasAspect > imgAspect) {
                        // Canvas is wider than image - fit to width
                        drawWidth = canvas.width;
                        drawHeight = canvas.width / imgAspect;
                        offsetY = (canvas.height - drawHeight) / 2;
                    } else {
                        // Canvas is taller than image - fit to height
                        drawHeight = canvas.height;
                        drawWidth = canvas.height * imgAspect;
                        offsetX = (canvas.width - drawWidth) / 2;
                    }

                    // Draw image centered with aspect ratio preserved
                    context.drawImage(
                        img,
                        offsetX / (window.devicePixelRatio || 1),
                        offsetY / (window.devicePixelRatio || 1),
                        drawWidth / (window.devicePixelRatio || 1),
                        drawHeight / (window.devicePixelRatio || 1)
                    );
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("resize", updateCanvasSize);
        };
    }, [imagesLoaded]);

    return (
        <div className="sticky top-0 h-screen w-full flex items-center justify-center bg-charcoal">
            <canvas
                ref={canvasRef}
                className="w-full h-full object-contain"
                style={{ maxWidth: "100%", maxHeight: "100%" }}
            />

            {/* Loading indicator */}
            {imagesLoaded < TOTAL_FRAMES && (
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                    <div className="font-mono text-xs text-gray-500">
                        Loading frames: {imagesLoaded}/{TOTAL_FRAMES}
                    </div>
                </div>
            )}
        </div>
    );
}
