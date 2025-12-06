"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import {
    Code2,
    Layers,
    Cpu,
    Database,
    Globe,
    Layout,
    Smartphone,
    Cloud,
    Server,
    FileCode,
    File,
    Box,
    BrainCircuit,
    Bot,
    Terminal,
    Zap,
    PenTool
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const technologies = [
    {
        category: "Frontend",
        tools: [
            { name: "Next.js", icon: Globe },
            { name: "React", icon: Code2 },
            { name: "TypeScript", icon: File },
            { name: "Tailwind CSS", icon: Layout },
            { name: "GSAP", icon: Layers },
            { name: "Anime.js", icon: Zap },
        ]
    },
    {
        category: "Backend & Cloud",
        tools: [
            { name: "Node.js", icon: Server },
            { name: "PostgreSQL", icon: Database },
            { name: "MongoDB", icon: Database },
            { name: "Django", icon: FileCode },
            { name: "Laravel", icon: Globe },
            { name: "WordPress", icon: PenTool },
            { name: "AWS", icon: Cloud },
            { name: "Docker", icon: Box },
            { name: "Redis", icon: Cpu },
        ]
    },
    {
        category: "Mobile & AI",
        tools: [
            { name: "React Native", icon: Smartphone },
            { name: "Flutter", icon: Smartphone },
            { name: "TensorFlow", icon: BrainCircuit },
            { name: "OpenAI API", icon: Bot },
            { name: "Python", icon: Terminal },
        ]
    }
];

export function TechStack() {
    const containerRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.set(".stack-title, .stack-category", { opacity: 0 });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
            }
        });

        tl.to(".stack-title", {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out"
        })
            .to(".stack-category", {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out"
            }, "-=0.4");

        // Advanced SVG path morphing animation
        gsap.to(".tech-morph-path", {
            attr: {
                d: "M0,50 Q25,30 50,50 T100,50 T150,50 T200,50"
            },
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        // Parallax layers with rotation
        gsap.to(".tech-layer-1", {
            y: -100,
            rotation: 90,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            }
        });

        gsap.to(".tech-layer-2", {
            y: -150,
            x: 50,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
            }
        });

        gsap.to(".tech-layer-3", {
            y: -200,
            x: -40,
            rotation: -45,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 2,
            }
        });

        // Orbiting particles around center
        gsap.to(".tech-orbit-1", {
            rotation: 360,
            transformOrigin: "center center",
            duration: 20,
            repeat: -1,
            ease: "none",
        });

        gsap.to(".tech-orbit-2", {
            rotation: -360,
            transformOrigin: "center center",
            duration: 15,
            repeat: -1,
            ease: "none",
        });

        // Morphing blobs with scale and opacity
        const blobs = gsap.utils.toArray(".tech-blob");
        blobs.forEach((blob: any, i) => {
            gsap.to(blob, {
                scale: 1.3,
                opacity: 0.15,
                duration: 3 + i * 0.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: i * 0.7,
            });

            gsap.to(blob, {
                x: (i % 2 === 0 ? 30 : -30),
                y: (i % 2 === 0 ? -40 : 40),
                duration: 5 + i,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });
        });

        // Grid line animation
        gsap.to(".tech-grid-line", {
            strokeDashoffset: -500,
            duration: 15,
            repeat: -1,
            ease: "none",
        });

        // Floating tech icons background
        gsap.to(".tech-float-icon", {
            y: -50,
            opacity: 0.3,
            duration: 4,
            stagger: 0.3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-24 bg-background relative border-t border-black/5 overflow-hidden">
            {/* SVG Morphing Background */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="techGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgb(10, 228, 72)" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="rgb(10, 228, 72)" stopOpacity="0.05" />
                    </linearGradient>
                </defs>
                <path className="tech-morph-path" d="M0,50 Q25,50 50,50 T100,50 T150,50 T200,50" stroke="url(#techGradient)" strokeWidth="2" fill="none" />
            </svg>

            {/* Animated Grid */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="techGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                        <path className="tech-grid-line" d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5,5" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#techGrid)" className="text-primary/40" />
            </svg>

            {/* Parallax Layers */}
            <div ref={bgRef} className="absolute inset-0 pointer-events-none">
                <div className="tech-layer-1 absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-primary/8 blur-[100px] rounded-full" />
                <div className="tech-layer-2 absolute bottom-[30%] right-[15%] w-[350px] h-[350px] bg-primary/10 blur-[120px] rounded-full" />
                <div className="tech-layer-3 absolute top-[50%] left-[40%] w-[250px] h-[250px] bg-primary/6 blur-[80px] rounded-full" />
            </div>

            {/* Morphing Blobs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="tech-blob absolute top-[15%] right-[20%] w-[280px] h-[280px] bg-primary/12 blur-[90px] rounded-full" />
                <div className="tech-blob absolute bottom-[25%] left-[25%] w-[320px] h-[320px] bg-primary/10 blur-[110px] rounded-full" />
                <div className="tech-blob absolute top-[60%] right-[35%] w-[200px] h-[200px] bg-primary/8 blur-[70px] rounded-full" />
            </div>

            {/* Orbiting Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] pointer-events-none">
                <div className="tech-orbit-1 absolute inset-0">
                    <div className="absolute top-0 left-1/2 w-3 h-3 rounded-full bg-primary/40 -translate-x-1/2" />
                    <div className="absolute bottom-0 left-1/2 w-3 h-3 rounded-full bg-primary/40 -translate-x-1/2" />
                </div>
                <div className="tech-orbit-2 absolute inset-8">
                    <div className="absolute left-0 top-1/2 w-2 h-2 rounded-full bg-primary/30 -translate-y-1/2" />
                    <div className="absolute right-0 top-1/2 w-2 h-2 rounded-full bg-primary/30 -translate-y-1/2" />
                </div>
            </div>

            {/* Floating Tech Icons */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <Code2 className="tech-float-icon absolute top-[10%] left-[8%] w-8 h-8 text-primary" />
                <Database className="tech-float-icon absolute top-[25%] right-[12%] w-6 h-6 text-primary" />
                <Cloud className="tech-float-icon absolute bottom-[20%] left-[15%] w-7 h-7 text-primary" />
                <Smartphone className="tech-float-icon absolute bottom-[35%] right-[20%] w-6 h-6 text-primary" />
                <BrainCircuit className="tech-float-icon absolute top-[70%] left-[70%] w-8 h-8 text-primary" />
            </div>

            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20 stack-title">
                    <h2 className="text-primary font-medium tracking-wide uppercase mb-4">Our Expertise</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-foreground">
                        Powered by Modern <span className="text-primary">Technology</span>
                    </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {technologies.map((tech, idx) => (
                        <div key={idx} className="stack-category bg-secondary/30 border border-black/5 rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 group shadow-sm hover:shadow-lg hover:shadow-primary/10 transform hover:scale-105">
                            <h4 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3 group-hover:text-primary transition-colors">
                                <span className="w-8 h-px bg-primary/50 block group-hover:w-12 transition-all" />
                                {tech.category}
                            </h4>

                            <div className="space-y-4">
                                {tech.tools.map((tool, tIdx) => (
                                    <div key={tIdx} className="flex items-center gap-4 text-muted group-hover:text-foreground transition-all duration-300 transform hover:translate-x-1">
                                        <div className="w-8 h-8 rounded bg-white border border-black/5 flex items-center justify-center text-primary/70 group-hover:text-primary group-hover:bg-primary/10 transition-all duration-300 transform group-hover:scale-110">
                                            <tool.icon className="w-4 h-4" />
                                        </div>
                                        <span className="font-medium">{tool.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
