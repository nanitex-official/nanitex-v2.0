"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export function Marquee() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const width = textRef.current!.offsetWidth;

        gsap.to(textRef.current, {
            x: -width / 2,
            duration: 20,
            ease: "none",
            repeat: -1,
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-10 bg-primary overflow-hidden border-y border-black/5">
            <div ref={textRef} className="flex whitespace-nowrap text-3xl font-bold text-white uppercase tracking-wider">
                <span className="mx-8">Innovation Beyond Limits</span>
                <span className="mx-8">•</span>
                <span className="mx-8">Next-Gen Solutions</span>
                <span className="mx-8">•</span>
                <span className="mx-8">Scalable Architecture</span>
                <span className="mx-8">•</span>
                <span className="mx-8">Creative Design</span>
                <span className="mx-8">•</span>
                <span className="mx-8">Innovation Beyond Limits</span>
                <span className="mx-8">•</span>
                <span className="mx-8">Next-Gen Solutions</span>
                <span className="mx-8">•</span>
                <span className="mx-8">Scalable Architecture</span>
                <span className="mx-8">•</span>
                <span className="mx-8">Creative Design</span>
                <span className="mx-8">•</span>
                <span className="mx-8">Innovation Beyond Limits</span>
                <span className="mx-8">•</span>
                <span className="mx-8">Next-Gen Solutions</span>
                <span className="mx-8">•</span>
                <span className="mx-8">Scalable Architecture</span>
                <span className="mx-8">•</span>
                <span className="mx-8">Creative Design</span>
            </div>
        </section>
    );
}
