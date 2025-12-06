"use client";

import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Mail, Phone, MapPin, Facebook, Linkedin, Twitter, Instagram } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
    const footerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: footerRef.current,
                start: "top 80%",
            },
        });

        tl.from(".footer-title", {
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
        })
            .from(".footer-content", {
                y: 30,
                opacity: 0,
                duration: 0.6,
                ease: "power2.out",
            }, "-=0.3")
            .from(".footer-links li", {
                x: -20,
                opacity: 0,
                duration: 0.4,
                stagger: 0.1,
                ease: "power2.out",
            }, "-=0.4")
            .from(".footer-map", {
                scale: 0.95,
                opacity: 0,
                duration: 0.6,
                ease: "power2.out",
            }, "-=0.3")
            .from(".footer-bottom", {
                y: 20,
                opacity: 0,
                duration: 0.4,
            }, "-=0.2");
    }, { scope: footerRef });

    return (
        <footer ref={footerRef} className="relative bg-background pt-32 pb-12 border-t border-black/5 overflow-hidden text-foreground">
            {/* Parallax Background Layers */}
            <div className="footer-layer-1 absolute top-[10%] right-[5%] w-[500px] h-[500px] bg-primary/8 blur-[120px] rounded-full pointer-events-none" />
            <div className="footer-layer-2 absolute bottom-[5%] left-[10%] w-[600px] h-[600px] bg-primary/6 blur-[140px] rounded-full pointer-events-none" />

            {/* Morphing Blobs */}
            <div className="footer-blob absolute top-[20%] left-[15%] w-[400px] h-[400px] bg-primary/8 blur-[100px] rounded-full pointer-events-none" />
            <div className="footer-blob absolute bottom-[20%] right-[15%] w-[350px] h-[350px] bg-primary/10 blur-[110px] rounded-full pointer-events-none" />

            {/* Animated Background Elements */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full pointer-events-none opacity-50" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/8 blur-[120px] rounded-full pointer-events-none opacity-50" />

            {/* Background Gradient Line */}
            <div className="footer-gradient-line absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
                    {/* Brand Section */}
                    <div className="footer-content">
                        <span className="footer-title text-3xl font-bold tracking-tighter text-foreground block mb-6">
                            Nanite<span className="text-primary">X</span>
                        </span>
                        <p className="text-muted max-w-sm leading-relaxed mb-8">
                            Empowering businesses with cutting-edge software solutions.
                            We turn complex challenges into simple, elegant digital products.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { icon: Twitter, label: "Twitter" },
                                { icon: Linkedin, label: "LinkedIn" },
                                { icon: Instagram, label: "Instagram" },
                                { icon: Facebook, label: "Facebook" },
                            ].map(({ icon: Icon, label }) => (
                                <a
                                    key={label}
                                    href="#"
                                    className="footer-social-icon w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted hover:text-white hover:bg-primary transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
                                    title={label}
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-foreground font-bold mb-6 text-lg">Quick Links</h4>
                        <ul className="space-y-3 text-muted footer-links">
                            <li><Link href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Services</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Portfolio</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">About Us</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Blog</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div className="footer-content space-y-6">
                        <div>
                            <h4 className="text-foreground font-bold mb-6 text-lg">Contact Info</h4>
                            <div className="space-y-4 text-sm">
                                <a href="mailto:hello@nanitex.com" className="flex items-center gap-3 text-muted hover:text-primary transition-colors group">
                                    <Mail className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                                    <span>hello@nanitex.com</span>
                                </a>
                                <a href="tel:+8801234567890" className="flex items-center gap-3 text-muted hover:text-primary transition-colors group">
                                    <Phone className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                                    <span>+880 123 456 7890</span>
                                </a>
                                <div className="flex items-start gap-3 text-muted">
                                    <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                    <span>123 Tech Avenue, Dhaka, Bangladesh</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom pt-8 border-t border-black/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted">
                    <p>© {new Date().getFullYear()} NaniteX. All rights reserved.</p>
                    <div className="flex gap-8">
                        <Link href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Privacy Policy</Link>
                        <Link href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Terms of Service</Link>
                        <Link href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
