"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Send, Mail, MapPin, Phone } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
    const containerRef = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const mapRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Set initial state for animations
        gsap.set('.contact-header, .contact-info, .contact-form', { opacity: 0 });
        gsap.set('.contact-info', { x: -50 });
        gsap.set('.contact-form', { x: 50 });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 70%',
            },
        });

        tl.to('.contact-header', {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
        })
            .to('.contact-info', {
                x: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out',
            }, '-=0.4')
            .to('.contact-form', {
                x: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out',
            }, '-=0.6');

        // Advanced parallax background layers
        gsap.to(".contact-layer-1", {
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

        gsap.to(".contact-layer-2", {
            y: -120,
            x: -50,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 2,
            }
        });

        // Morphing blobs animation
        const blobs = gsap.utils.toArray(".contact-blob");
        blobs.forEach((blob: any, i) => {
            gsap.to(blob, {
                scale: 1.2,
                opacity: 0.2,
                x: (i % 2 === 0 ? 30 : -30),
                y: (i % 2 === 0 ? -40 : 40),
                duration: 5 + i * 1.2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });
        });

        // Map scale animation on scroll
        gsap.to(".contact-map", {
            scale: 1.05,
            duration: 0.5,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 50%",
                end: "bottom 50%",
                scrub: 1,
            }
        });

        // Form input focus animations
        const inputs = containerRef.current?.querySelectorAll("input, textarea");
        if (inputs) {
            inputs.forEach((input) => {
                input.addEventListener("focus", () => {
                    gsap.to(input, {
                        scale: 1.02,
                        duration: 0.3,
                        ease: "back.out(1.7)",
                    });
                });
                input.addEventListener("blur", () => {
                    gsap.to(input, {
                        scale: 1,
                        duration: 0.3,
                        ease: "power2.out",
                    });
                });
            });
        }

    }, { scope: containerRef });

    return (
        <section id="contact" ref={containerRef} className="py-32 bg-background relative overflow-hidden">
            {/* Parallax Background Layers */}
            <div className="contact-layer-1 absolute top-[15%] right-[10%] w-[350px] h-[350px] bg-primary/10 blur-[100px] rounded-full pointer-events-none mix-blend-multiply" />
            <div className="contact-layer-2 absolute bottom-[25%] left-[15%] w-[400px] h-[400px] bg-primary/12 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />

            {/* Morphing Blobs */}
            <div className="contact-blob absolute top-[20%] left-[20%] w-[300px] h-[300px] bg-primary/8 blur-[80px] rounded-full pointer-events-none" />
            <div className="contact-blob absolute bottom-[20%] right-[25%] w-[320px] h-[320px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20 contact-header">
                    <h2 className="text-primary font-medium tracking-wide uppercase mb-4">Get in Touch</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-foreground">
                        Let's Build Something <br className="hidden md:block" />
                        <span className="text-primary">
                            Extraordinary
                        </span>
                    </h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="contact-info space-y-10">
                        <p className="text-muted text-lg leading-relaxed">
                            Have a project in mind? We'd love to hear about it.
                            Reach out to us for a consultation or just to say hello.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4 group">
                                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-foreground font-bold mb-1 group-hover:text-primary transition-colors">Email Us</h4>
                                    <p className="text-muted group-hover:text-foreground transition-colors">hello@nanitex.com</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 group">
                                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-foreground font-bold mb-1 group-hover:text-primary transition-colors">Call Us</h4>
                                    <p className="text-muted group-hover:text-foreground transition-colors">+880 1234 567890</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 group">
                                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-foreground font-bold mb-1 group-hover:text-primary transition-colors">Visit Us</h4>
                                    <p className="text-muted group-hover:text-foreground transition-colors">123 Tech Avenue, Dhaka, Bangladesh</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form bg-white border border-black/5 rounded-2xl p-8 backdrop-blur-sm shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 transform hover:scale-105">
                        <form ref={formRef} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                                    <input type="text" id="name" className="w-full bg-secondary/30 border border-black/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary/50 focus:bg-white transition-all duration-300" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                                    <input type="email" id="email" className="w-full bg-secondary/30 border border-black/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary/50 focus:bg-white transition-all duration-300" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                                <textarea id="message" rows={4} className="w-full bg-secondary/30 border border-black/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary/50 focus:bg-white transition-all duration-300 resize-none" placeholder="Tell us about your project..." />
                            </div>

                            <button type="button" className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-primary/90 transition-all duration-300 flex items-center justify-center gap-2 group transform hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-primary/50">
                                Send Message
                                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Google Map Section */}
                <div className="contact-map mt-20 mb-16 rounded-2xl overflow-hidden border border-black/10 shadow-xl shadow-black/5 h-96">
                    <iframe
                        ref={mapRef}
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.9018651693254!2d90.36621072346911!3d23.81086419999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7215c59c8b1%3A0x4f3b7c1b3c1b3c1b!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2sbd!4v"
                        width="100%"
                        height="100%"
                        style={{ border: "none" }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="NaniteX Location"
                    />
                </div>

            </div>
        </section>
    );
}
