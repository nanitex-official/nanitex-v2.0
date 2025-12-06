"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Quote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        name: "Aovin",
        role: "Client",
        text: "This app exceeded my expectations! The interface is sleek, navigation is smooth, and features are practical. The team delivered with professionalism and creativity. Truly outstanding work overall.",
    },
    {
        name: "Principal",
        role: "Client",
        text: "This cover page generator is amazing! Clean design, easy to use, and delivers professional results instantly. The team’s dedication and creativity make this a truly outstanding and reliable service.",
    },
    {
        name: "TechStart CEO",
        role: "Partner",
        text: "Working with NaniteX was a game-changer. Their AI integration strategies propelled our product ahead of the competition. Highly recommended!",
    },
    {
        name: "Global Retail",
        role: "Enterprise Client",
        text: "The ERP solution provided by NaniteX streamlined our operations significantly. We saw a 40% increase in efficiency within the first quarter.",
    },
];

export function Testimonials() {
    const containerRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.set(".testimonial-card", { opacity: 0, scale: 0.9 });

        gsap.to(".testimonial-card", {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
            },
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out",
        });

        // Floating quote symbols animation
        gsap.to(".testimonial-float-quote", {
            y: -40,
            x: "random(-30, 30)",
            rotation: "random(-15, 15)",
            opacity: 0.1,
            duration: 4,
            stagger: 0.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        // Parallax background layers
        gsap.to(".testimonial-layer-1", {
            y: -80,
            x: 30,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            }
        });

        gsap.to(".testimonial-layer-2", {
            y: -120,
            x: -40,
            rotation: 45,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
            }
        });

        gsap.to(".testimonial-layer-3", {
            y: -160,
            rotation: -30,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 2,
            }
        });

        // Morphing blobs
        const blobs = gsap.utils.toArray(".testimonial-blob");
        blobs.forEach((blob: any, i) => {
            gsap.to(blob, {
                scale: 1.3,
                x: (i % 2 === 0 ? 40 : -40),
                y: (i % 2 === 0 ? -30 : 30),
                duration: 6 + i,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: i * 0.5,
            });
        });

        // Sparkle effect
        gsap.to(".testimonial-sparkle", {
            scale: 1.5,
            opacity: 0,
            duration: 2,
            stagger: {
                each: 0.3,
                repeat: -1,
            },
            ease: "power1.out",
        });

    }, { scope: containerRef });

    return (
        <section id="testimonials" ref={containerRef} className="py-24 bg-background relative overflow-hidden">
            {/* Parallax Background Layers */}
            <div ref={bgRef} className="absolute inset-0 pointer-events-none">
                <div className="testimonial-layer-1 absolute top-[15%] right-[10%] w-[350px] h-[350px] bg-primary/10 blur-[100px] rounded-full" />
                <div className="testimonial-layer-2 absolute bottom-[20%] left-[15%] w-[400px] h-[400px] bg-primary/12 blur-[120px] rounded-full" />
                <div className="testimonial-layer-3 absolute top-[50%] left-[45%] w-[280px] h-[280px] bg-primary/8 blur-[90px] rounded-full" />
            </div>

            {/* Morphing Blobs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="testimonial-blob absolute top-[25%] left-[20%] w-[300px] h-[300px] bg-primary/8 blur-[80px] rounded-full" />
                <div className="testimonial-blob absolute bottom-[30%] right-[25%] w-[320px] h-[320px] bg-primary/10 blur-[100px] rounded-full" />
            </div>

            {/* Floating Quote Symbols */}
            <div className="absolute inset-0 pointer-events-none opacity-10">
                <Quote className="testimonial-float-quote absolute top-[10%] left-[8%] w-12 h-12 text-primary" />
                <Quote className="testimonial-float-quote absolute top-[30%] right-[12%] w-10 h-10 text-primary" />
                <Quote className="testimonial-float-quote absolute bottom-[20%] left-[15%] w-14 h-14 text-primary" />
                <Quote className="testimonial-float-quote absolute bottom-[40%] right-[18%] w-8 h-8 text-primary" />
                <Quote className="testimonial-float-quote absolute top-[60%] left-[50%] w-10 h-10 text-primary" />
            </div>

            {/* Sparkle Effects */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className="testimonial-sparkle absolute w-1 h-1 rounded-full bg-primary/60"
                        style={{
                            left: `${15 + i * 12}%`,
                            top: `${20 + (i % 3) * 20}%`,
                        }}
                    />
                ))}
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <p className="text-primary font-medium tracking-wide uppercase mb-2">Testimonials</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                        Our Success is Measured by <span className="text-primary">Your Satisfaction</span>
                    </h2>
                    <p className="mt-6 text-muted max-w-2xl mx-auto">
                        Their success is the greatest reflection of our commitment to excellence.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {testimonials.map((t, idx) => (
                        <div key={idx} className="testimonial-card bg-secondary/50 p-8 rounded-3xl border border-black/5 relative hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-primary/10 group transform hover:scale-105">
                            <p className="text-lg text-muted mb-6 italic relative z-10 group-hover:text-foreground transition-colors">{t.text && `"${t.text}"`}</p>
                            <div className="group-hover:text-primary transition-colors">
                                <h4 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{t.name}</h4>
                                <p className="text-primary text-sm group-hover:text-foreground transition-colors">{t.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
