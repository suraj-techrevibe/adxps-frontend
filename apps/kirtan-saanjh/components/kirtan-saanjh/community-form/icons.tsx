import React from "react";
import Image from "next/image";

export function LotusSmall(): React.ReactElement {
    return (
        <Image src="/kirtan-saanjh/icons/lotus.png" alt="" width={28} height={24} className="opacity-70" />
    );
}

export function LotusLarge(): React.ReactElement {
    return (
        <Image src="/kirtan-saanjh/icons/lotus.png" alt="" width={36} height={30} />
    );
}

