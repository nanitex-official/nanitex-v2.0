"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

interface AnimatedBackgroundProps {
    className?: string;
    children?: React.ReactNode;
}

export function AnimatedBackground({ className = "", children }: AnimatedBackgroundProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Animate multiple background layers
        const layers = containerRef.current?.querySelectorAll(".bg-layer");

        if (layers) {
            layers.forEach((layer, idx) => {
                gsap.to(layer, {
                    y: idx % 2 === 0 ? 30 : -30,
                    duration: 8 + idx * 2,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            });
        }
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
            {/* Background layers with animations */}
            <div className="bg-layer absolute top-0 right-10 w-[300px] h-[300px] bg-primary/10 blur-[100px] rounded-full pointer-events-none mix-blend-multiply" />
            <div className="bg-layer absolute bottom-10 left-1/4 w-[400px] h-[400px] bg-primary/8 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
            <div className="bg-layer absolute top-1/3 left-1/3 w-[350px] h-[350px] bg-primary/5 blur-[130px] rounded-full pointer-events-none mix-blend-overlay" />
            {children}
        </div>
    );
}
