"use client";

import { useRef, ReactElement, cloneElement } from "react";
import gsap from "gsap";

interface MagneticProps {
    children: ReactElement;
    strength?: number;
}

export function Magnetic({ children, strength = 0.5 }: MagneticProps) {
    const ref = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current!.getBoundingClientRect();

        const x = clientX - (left + width / 2);
        const y = clientY - (top + height / 2);

        gsap.to(ref.current, {
            x: x * strength,
            y: y * strength,
            duration: 1,
            ease: "elastic.out(1, 0.3)",
        });
    };

    const handleMouseLeave = () => {
        gsap.to(ref.current, {
            x: 0,
            y: 0,
            duration: 1,
            ease: "elastic.out(1, 0.3)",
        });
    };

    return (
        <div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="inline-block">
            {cloneElement(children, { ...(children.props as any), className: (children.props as any).className || "" })}
        </div>
    );
}
