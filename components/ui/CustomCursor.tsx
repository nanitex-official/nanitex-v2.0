"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const followerRef = useRef<HTMLDivElement>(null);
    const dotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;
        const dot = dotRef.current;

        if (!cursor || !follower || !dot) return;

        let mouseX = 0;
        let mouseY = 0;

        const moveCursor = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Fast dot movement
            gsap.to(dot, {
                x: e.clientX,
                y: e.clientY,
                duration: 0,
            });

            // Smooth cursor circle
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
            });

            // Smooth follower with delay
            gsap.to(follower, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.3,
            });
        };

        const handleLinkHover = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const isClickable = target.tagName === "A" || target.tagName === "BUTTON" || target.closest("button");

            if (isClickable) {
                // Scale up dot
                gsap.to(dot, {
                    scale: 1.5,
                    duration: 0.3,
                });

                // Scale up cursor
                gsap.to(cursor, {
                    scale: 1.2,
                    duration: 0.3,
                });

                // Scale up and glow follower
                gsap.to(follower, {
                    scale: 3,
                    backgroundColor: "rgba(10, 228, 72, 0.3)",
                    duration: 0.3,
                });
            }
        };

        const handleLinkLeave = () => {
            gsap.to(dot, {
                scale: 1,
                duration: 0.3,
            });

            gsap.to(cursor, {
                scale: 1,
                duration: 0.3,
            });

            gsap.to(follower, {
                scale: 1,
                backgroundColor: "rgba(10, 228, 72, 0.1)",
                duration: 0.3,
            });
        };

        window.addEventListener("mousemove", moveCursor);
        document.addEventListener("mouseenter", handleLinkHover, true);
        document.addEventListener("mouseleave", handleLinkLeave, true);

        const links = document.querySelectorAll("a, button");
        links.forEach((link) => {
            (link as HTMLElement).addEventListener("mouseenter", handleLinkHover as EventListener);
            (link as HTMLElement).addEventListener("mouseleave", handleLinkLeave as EventListener);
        });

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            document.removeEventListener("mouseenter", handleLinkHover as EventListener, true);
            document.removeEventListener("mouseleave", handleLinkLeave as EventListener, true);
            links.forEach((link) => {
                (link as HTMLElement).removeEventListener("mouseenter", handleLinkHover as EventListener);
                (link as HTMLElement).removeEventListener("mouseleave", handleLinkLeave as EventListener);
            });
        };
    }, []);

    return (
        <>
            {/* Dot - Innermost cursor */}
            <div
                ref={dotRef}
                className="fixed w-2 h-2 bg-primary rounded-full pointer-events-none z-9999 -translate-x-1/2 -translate-y-1/2 hidden md:block"
                style={{ top: 0, left: 0 }}
            />

            {/* Main Cursor Circle */}
            <div
                ref={cursorRef}
                className="fixed w-6 h-6 border-2 border-primary rounded-full pointer-events-none z-9999 -translate-x-1/2 -translate-y-1/2 hidden md:block"
                style={{ top: 0, left: 0 }}
            />

            {/* Follower Circle - Glow effect */}
            <div
                ref={followerRef}
                className="fixed w-10 h-10 border border-primary/50 rounded-full pointer-events-none z-9998 -translate-x-1/2 -translate-y-1/2 hidden md:block"
                style={{
                    top: 0,
                    left: 0,
                    boxShadow: "0 0 20px rgba(10, 228, 72, 0.2)",
                    backgroundColor: "rgba(10, 228, 72, 0.1)",
                }}
            />
        </>
    );
}
