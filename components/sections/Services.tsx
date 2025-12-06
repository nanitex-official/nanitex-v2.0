"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Code2, Globe, Smartphone, BarChart, Server, Shield, BrainCircuit, Bot, Eye } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        icon: Code2,
        title: "Software Development",
        desc: "Leverage advanced software to boost scalability, flexibility, and performance. Our solutions deliver security.",
    },
    {
        icon: Globe,
        title: "Web Development",
        desc: "Optimize your business operations with reliable web solutions, from design to deployment.",
    },
    {
        icon: Smartphone,
        title: "App Development",
        desc: "In today’s digital world, building apps is more critical than ever. Our comprehensive solutions deliver excellence.",
    },
    {
        icon: BarChart,
        title: "IT Consulting & Strategy",
        desc: "Achieve your business goals with expert IT consulting and strategy services. We help identify opportunities.",
    },
    {
        icon: Server,
        title: "Managed IT Services",
        desc: "Focus on your core business while we manage your IT operations. Includes 24/7 monitoring and support.",
    },
    {
        icon: Shield,
        title: "Cybersecurity Services",
        desc: "Create a robust and secure network infrastructure. We develop networks that excel in security.",
    },
    {
        icon: BrainCircuit,
        title: "AI & Machine Learning",
        desc: "Custom AI models and predictive analytics to automate decision-making and drive business intelligence.",
    },
    {
        icon: Bot,
        title: "Generative AI Solutions",
        desc: "Integrate LLMs and build intelligent chatbots to revolutionize customer support and content creation.",
    },
    {
        icon: Eye,
        title: "Computer Vision",
        desc: "Advanced image recognition and video analysis systems for automated quality control and security.",
    },
];

export function Services() {
    const containerRef = useRef<HTMLDivElement>(null);
    const floatingElementsRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Advanced morphing path animation with ScrollTrigger
        gsap.to(".service-morph-circle", {
            attr: { r: 150 },
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: {
                each: 0.5,
                repeat: -1,
            }
        });

        // Complex spiral motion animation
        const spiralShapes = gsap.utils.toArray(".service-spiral");
        spiralShapes.forEach((shape: any, i) => {
            gsap.to(shape, {
                motionPath: {
                    path: [
                        { x: 0, y: 0 },
                        { x: 50, y: -50 },
                        { x: 0, y: -100 },
                        { x: -50, y: -50 },
                        { x: 0, y: 0 }
                    ],
                    curviness: 1.5,
                },
                duration: 8 + i * 2,
                repeat: -1,
                ease: "none",
                delay: i * 0.5,
            });

            gsap.to(shape, {
                rotation: 360,
                duration: 6 + i,
                repeat: -1,
                ease: "none",
            });
        });

        // Parallax layers with ScrollTrigger
        gsap.to(".service-layer-1", {
            y: -100,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            }
        });

        gsap.to(".service-layer-2", {
            y: -150,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
            }
        });

        gsap.to(".service-layer-3", {
            y: -200,
            rotation: 180,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 2,
            }
        });

        // Magnetic field effect
        gsap.to(".service-magnetic", {
            scale: 1.3,
            opacity: 0.3,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut",
            stagger: {
                each: 0.8,
                from: "center",
            }
        });

        // Continuous flowing background animation (same as hero)
        gsap.to(".services-bg-1", {
            y: 40,
            x: 20,
            duration: 8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        gsap.to(".services-bg-2", {
            y: -50,
            x: -30,
            duration: 9,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        gsap.to(".services-bg-3", {
            y: 60,
            rotation: 360,
            duration: 12,
            repeat: -1,
            ease: "sine.inOut",
        });

        // Stagger title animation
        gsap.fromTo(".service-text",
            { y: 30, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                }
            }
        );

        // Icon rotation animation on scroll
        gsap.to(".service-icon", {
            rotation: 360,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
                end: "bottom 20%",
                scrub: 1,
            },
            duration: 1,
            stagger: 0.1,
        });

        // Hover animation for cards
        const cards = containerRef.current?.querySelectorAll(".service-card");
        if (cards) {
            cards.forEach((card) => {
                card.addEventListener("mouseenter", () => {
                    gsap.to(card, {
                        y: -10,
                        duration: 0.3,
                        ease: "power2.out",
                    });

                    // Icon animation
                    gsap.to(card.querySelector(".service-icon"), {
                        scale: 1.3,
                        rotation: 45,
                        duration: 0.3,
                        ease: "back.out(1.7)",
                    });

                    // Glow effect
                    gsap.to(card, {
                        boxShadow: "0 20px 40px rgba(10, 228, 72, 0.2)",
                        duration: 0.3,
                    });
                });

                card.addEventListener("mouseleave", () => {
                    gsap.to(card, {
                        y: 0,
                        duration: 0.3,
                        ease: "power2.out",
                    });

                    gsap.to(card.querySelector(".service-icon"), {
                        scale: 1,
                        rotation: 0,
                        duration: 0.3,
                        ease: "power2.out",
                    });

                    gsap.to(card, {
                        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.07)",
                        duration: 0.3,
                    });
                });
            });
        }

    }, { scope: containerRef });

    return (
        <section id="services" ref={containerRef} className="py-24 bg-secondary relative overflow-hidden">
            {/* SVG Morphing Animation */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="serviceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgb(10, 228, 72)" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="rgb(10, 228, 72)" stopOpacity="0.05" />
                    </linearGradient>
                </defs>
                <circle className="service-morph-circle" cx="20%" cy="30%" r="80" fill="url(#serviceGradient)" />
                <circle className="service-morph-circle" cx="80%" cy="60%" r="100" fill="url(#serviceGradient)" />
                <circle className="service-morph-circle" cx="50%" cy="80%" r="60" fill="url(#serviceGradient)" />
            </svg>

            {/* Parallax Layers */}
            <div ref={floatingElementsRef} className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="service-layer-1 absolute top-[10%] left-[15%] w-32 h-32 rounded-full bg-primary/10 blur-xl" />
                <div className="service-layer-1 absolute bottom-[20%] right-[20%] w-40 h-40 rounded-full bg-primary/8 blur-xl" />
                
                <div className="service-layer-2 absolute top-[40%] right-[10%] w-28 h-28 rounded-full bg-primary/15 blur-lg" />
                <div className="service-layer-2 absolute bottom-[40%] left-[25%] w-36 h-36 rounded-full bg-primary/12 blur-lg" />
                
                <div className="service-layer-3 absolute top-[60%] left-[40%] w-24 h-24 bg-primary/10 blur-md" />
                <div className="service-layer-3 absolute top-[25%] right-[35%] w-20 h-20 bg-primary/8 blur-md" />
            </div>

            {/* Spiral Motion Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="service-spiral absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-primary/40" />
                <div className="service-spiral absolute top-1/3 right-1/3 w-3 h-3 rounded-full bg-primary/35" />
                <div className="service-spiral absolute bottom-1/3 left-1/2 w-5 h-5 rounded-full bg-primary/30" />
            </div>

            {/* Magnetic Field Effect */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="service-magnetic absolute top-20 left-[10%] w-2 h-2 rounded-full bg-primary/50" />
                <div className="service-magnetic absolute top-32 left-[15%] w-2 h-2 rounded-full bg-primary/50" />
                <div className="service-magnetic absolute top-40 left-[12%] w-2 h-2 rounded-full bg-primary/50" />
                
                <div className="service-magnetic absolute bottom-24 right-[12%] w-2 h-2 rounded-full bg-primary/50" />
                <div className="service-magnetic absolute bottom-32 right-[18%] w-2 h-2 rounded-full bg-primary/50" />
                <div className="service-magnetic absolute bottom-40 right-[15%] w-2 h-2 rounded-full bg-primary/50" />
            </div>

            {/* Animated Background Blobs */}
            <div className="services-bg-1 absolute top-0 right-10 w-[300px] h-[300px] bg-primary/10 blur-[100px] rounded-full pointer-events-none mix-blend-multiply" />
            <div className="services-bg-2 absolute bottom-10 left-1/4 w-[400px] h-[400px] bg-primary/8 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
            <div className="services-bg-3 absolute top-1/2 right-1/3 w-[250px] h-[250px] bg-primary/5 blur-[80px] rounded-full pointer-events-none mix-blend-overlay" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-16 text-center">
                    <h2 className="service-text text-secondary text-primary font-medium tracking-wide uppercase mb-4">What We Do</h2>
                    <h3 className="service-text text-3xl md:text-5xl font-bold text-foreground">
                        Empowering Growth with <span className="text-primary">Smart IT Services</span>
                    </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, idx) => (
                        <div
                            key={idx}
                            className="service-card bg-white border border-black/5 p-8 rounded-2xl hover:border-primary/50 transition-all duration-300 group hover:shadow-lg shadow-sm transform hover:scale-105"
                            style={{ perspective: "1000px" }}
                        >
                            <div className="service-icon w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white text-primary transition-all duration-300 transform group-hover:scale-110">
                                <service.icon className="w-7 h-7" />
                            </div>
                            <h4 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">{service.title}</h4>
                            <p className="text-muted leading-relaxed">
                                {service.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
