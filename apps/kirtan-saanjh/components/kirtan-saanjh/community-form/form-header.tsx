import React from "react";
import { LotusLarge } from "./icons";
import ScrollOrnament from "../scroll-ornament";

export default function FormHeader(): React.ReactElement {
    return (
        <div className="relative flex items-start justify-center w-full mb-8">
            {/* Left corner ornament */}
            <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2">
                <ScrollOrnament />
            </div>
            {/* Right corner ornament */}
            <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2">
                <ScrollOrnament flip />
            </div>

            {/* Header content */}
            <div className="px-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                    <LotusLarge />
                    <h2
                        className="font-bold text-amber-400"
                        style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)" }}
                    >
                        Become a Program Partner
                    </h2>
                    <LotusLarge />
                </div>

                <p className="text-white text-[clamp(0.9rem,1.5vw,1.125rem)] max-w-4xl font-['Poppins',_sans-serif] font-normal leading-relaxed">
                    Choose how you or your organisation would like to collaborate with Kirtan Saanjh.
                    Every partnership helps us bring people together through music, devotion, and
                    community while supporting charitable initiatives.
                </p>
            </div>
        </div>
    );
}
