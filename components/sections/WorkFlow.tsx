"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { FileSearch, PenTool, Code, CheckCircle, Handshake, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        icon: FileSearch,
        title: "Requirement Analysis",
        desc: "We analyze your needs and create detailed design mockups to visualize the solution.",
        number: "01",
    },
    {
        icon: PenTool,
        title: "Contract Sign",
        desc: "We finalize the scope and terms to ensure a transparent and trusted partnership.",
        number: "02",
    },
    {
        icon: Code,
        title: "Development",
        desc: "Our expert team builds your software with a focus on code quality and performance.",
        number: "03",
    },
    {
        icon: Handshake,
        title: "Handover & Support",
        desc: "We deliver the final product and provide lifetime support to ensure your success.",
        number: "04",
    },
];

export function WorkFlow() {
    const containerRef = useRef<HTMLDivElement>(null);
    const stepsRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
            },
        });

        tl.from(".workflow-title", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
        })
            .from(".workflow-step", {
                y: 50,
                opacity: 0,
                scale: 0.8,
                rotationX: -15,
                duration: 0.8,
                stagger: 0.2,
                ease: "back.out(1.7)",
            }, "-=0.4");

        // Advanced connector line animation with wave effect
        gsap.fromTo(".connector-fill", {
            scaleX: 0,
            transformOrigin: "left center",
        }, {
            scaleX: 1,
            duration: 2.5,
            ease: "power2.inOut",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 60%",
            },
        });

        // Pulsing wave animation on connector
        gsap.to(".connector-pulse", {
            x: "100%",
            duration: 3,
            repeat: -1,
            ease: "power1.inOut",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 60%",
            },
        });

        // Step numbers rotation on scroll
        gsap.to(".workflow-number", {
            rotation: 360,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 60%",
                end: "bottom 40%",
                scrub: 2,
            }
        });

        // Icon scale animation on scroll
        gsap.to(".workflow-icon", {
            scale: 1.2,
            duration: 0.5,
            stagger: 0.3,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
        });

        // Parallax background layers
        gsap.to(".workflow-bg-layer-1", {
            y: -80,
            x: 40,
            rotation: 45,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
            }
        });

        gsap.to(".workflow-bg-layer-2", {
            y: -120,
            x: -30,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 2,
            }
        });

        // Floating particles around steps
        gsap.to(".workflow-particle", {
            y: -30,
            x: "random(-20, 20)",
            opacity: 0,
            duration: 2,
            stagger: 0.1,
            repeat: -1,
            ease: "power1.out",
        });

        // Add hover animations for step cards
        const stepCards = gsap.utils.toArray(".workflow-step");
        stepCards.forEach((card: any) => {
            card.addEventListener("mouseenter", () => {
                gsap.to(card.querySelector(".workflow-number"), {
                    scale: 1.2,
                    rotation: "+=180",
                    duration: 0.5,
                    ease: "back.out(2)",
                });
                gsap.to(card.querySelector(".workflow-icon"), {
                    y: -10,
                    duration: 0.3,
                    ease: "power2.out",
                });
            });
            
            card.addEventListener("mouseleave", () => {
                gsap.to(card.querySelector(".workflow-number"), {
                    scale: 1,
                    duration: 0.5,
                    ease: "back.out(2)",
                });
                gsap.to(card.querySelector(".workflow-icon"), {
                    y: 0,
                    duration: 0.3,
                    ease: "power2.out",
                });
            });
        });

    }, { scope: containerRef });

    return (
        <section id="workflow" ref={containerRef} className="py-32 bg-secondary/30 relative overflow-hidden">
            {/* Parallax Background Layers */}
            <div className="workflow-bg-layer-1 absolute top-1/4 right-[15%] w-[350px] h-[350px] bg-primary/12 blur-[100px] rounded-full pointer-events-none mix-blend-multiply" />
            <div className="workflow-bg-layer-2 absolute bottom-1/3 left-[10%] w-[400px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
            <div className="workflow-bg-layer-1 absolute top-[60%] left-[45%] w-[300px] h-[300px] bg-primary/8 blur-[90px] rounded-full pointer-events-none mix-blend-multiply" />

            {/* Floating Particles */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(12)].map((_, i) => (
                    <div
                        key={i}
                        className="workflow-particle absolute w-2 h-2 rounded-full bg-primary/30"
                        style={{
                            left: `${10 + i * 8}%`,
                            top: `${20 + (i % 3) * 25}%`,
                            filter: `blur(${Math.random() * 1.5}px)`,
                        }}
                    />
                ))}
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20 workflow-title">
                    <h2 className="text-primary font-medium tracking-wide uppercase mb-4">Our Process</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-foreground">
                        From Concept to &nbsp;
                        <span className="text-primary">
                            Completion
                        </span>
                    </h3>
                    <p className="mt-4 text-muted max-w-2xl mx-auto">
                        A seamless journey designed to deliver excellence at every stage.
                    </p>
                </div>

                <div className="relative pt-10" ref={stepsRef}>
                    {/* Connector Line (Desktop) */}
                    <div className="absolute top-[3.5rem] left-0 w-full h-[2px] hidden md:block overflow-hidden">
                        {/* Background Dashed Line */}
                        <div className="absolute w-full h-full border-t-2 border-dashed border-black/10" />
                        {/* Animated Fill Line */}
                        <div className="connector-fill absolute w-full h-full bg-gradient-to-r from-primary/40 via-primary/60 to-primary/40 -translate-y-[1px]" />
                        {/* Moving Pulse */}
                        <div className="connector-pulse absolute w-32 h-2 bg-gradient-to-r from-transparent via-primary to-transparent -translate-y-[1px] blur-sm" style={{ left: '-10%' }} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                        {steps.map((step, idx) => (
                            <div key={idx} className="workflow-step relative flex flex-col items-center group">
                                {/* Step Number Badge */}
                                <div className="w-28 h-28 flex items-center justify-center relative mb-8">
                                    <div className="workflow-number w-14 h-14 bg-white border border-black/10 rounded-full flex items-center justify-center text-foreground font-bold text-lg relative z-20 group-hover:border-primary group-hover:text-primary group-hover:bg-primary/10 transition-all duration-300 shadow-sm group-hover:shadow-lg group-hover:shadow-primary/20">
                                        {step.number}
                                    </div>
                                    {/* Outer Rings */}
                                    <div className="absolute inset-0 border border-black/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 delay-75" />
                                    <div className="absolute inset-2 border border-black/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
                                </div>

                                {/* Content */}
                                <div className="text-center px-4">
                                    <div className="workflow-icon mb-4 inline-flex p-3 rounded-xl bg-white border border-black/5 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300 shadow-md transform group-hover:scale-110">
                                        <step.icon className="w-6 h-6 text-muted group-hover:text-primary transition-colors" />
                                    </div>
                                    <h4 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{step.title}</h4>
                                    <p className="text-sm text-muted leading-relaxed group-hover:text-foreground/80 transition-colors">
                                        {step.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
