import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { ClientMarquee } from "@/components/sections/ClientMarquee";

export function HomePage() {
    return (
        <>
            <Hero />
            <Marquee />
            <ClientMarquee />
        </>
    );
}
