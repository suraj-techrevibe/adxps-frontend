import React from "react";
import Image from "next/image";

export default function ScrollOrnament({ flip = false }: { flip?: boolean }): React.ReactElement {
    return (
        <div className={flip ? "scale-x-[-1]" : ""}>
            <Image src="/kirtan-saanjh/community.png" alt="" width={80} height={60} className="opacity-40" />
        </div>
    );
}
