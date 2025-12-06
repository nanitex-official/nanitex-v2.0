"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

export function PreLoader() {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const hasLoaded = localStorage.getItem("preloaderSeen");
        
        if (hasLoaded) {
            setIsVisible(false);
            return;
        }

        const tl = gsap.timeline({
            onComplete: () => {
                localStorage.setItem("preloaderSeen", "true");
                setIsVisible(false);
            },
        });

        // Animate loader elements
        tl.from(".loader-circle", {
            scale: 0,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "back.out",
        })
            .to(".loader-text", {
                opacity: 1,
                duration: 0.4,
            }, "-=0.2")
            .to(".loader-circle", {
                rotation: 360,
                duration: 1.5,
                ease: "none",
                repeat: 2,
            }, 0)
            .to(
                ".preloader-container",
                {
                    opacity: 0,
                    duration: 0.6,
                    ease: "power2.inOut",
                },
                "+=0.5"
            );

        return () => {
            tl.kill();
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div className="preloader-container fixed inset-0 bg-background z-50 flex items-center justify-center overflow-hidden">
            <div className="relative w-32 h-32">
                {/* Animated circles */}
                <div className="loader-circle absolute inset-0 border-4 border-transparent border-t-primary border-r-primary rounded-full animate-spin" />
                <div className="loader-circle absolute inset-2 border-4 border-transparent border-b-primary border-l-primary rounded-full animate-spin" style={{ animationDirection: "reverse" }} />
                
                {/* Center content */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <span className="loader-text text-2xl font-bold text-primary opacity-0">
                            NaniteX
                        </span>
                    </div>
                </div>
            </div>

            {/* Loading text */}
            <div className="absolute bottom-12 text-center">
                <p className="loader-text text-sm text-muted opacity-0 tracking-widest">
                    LOADING
                </p>
            </div>
        </div>
    );
}
