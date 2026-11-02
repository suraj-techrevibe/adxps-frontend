import React from "react";
import { LotusSmall } from "./icons";
import { PARTNER_TYPES } from "./constants";

export default function PartnerCards(): React.ReactElement {
    return (
        <div className="w-full max-w-5xl mb-10 overflow-x-auto pb-2">
            <div className="flex gap-3" style={{ minWidth: "max-content" }}>
                {PARTNER_TYPES.map((p) => (
                    <div
                        key={p.title}
                        className="flex flex-col items-center text-center gap-2 rounded-xl p-4 border border-white/10"
                        style={{
                            width: "112px",
                            background: "rgba(255,255,255,0.05)",
                            backdropFilter: "blur(6px)",
                        }}
                    >
                        <LotusSmall />
                        <span className="text-white font-semibold text-xs leading-snug">
                            {p.title}
                        </span>
                        <span className="text-white/45 text-[0.6rem] leading-tight">
                            {p.description}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
