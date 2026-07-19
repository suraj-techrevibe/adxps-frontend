"use client";

import React from "react";
import KirtanPartnerHero from "@/components/kirtan-saanjh/community-form/partner-hero";
import FormHeader from "@/components/kirtan-saanjh/community-form/form-header";
import PartnerCards from "@/components/kirtan-saanjh/community-form/partner-cards";
import PartnerForm from "@/components/kirtan-saanjh/community-form/form-section";

export default function KirtanProgramPartnerSection(): React.ReactElement {
    return (
        <>
            <KirtanPartnerHero />
            <section
                className="w-full px-6 md:px-12 py-12 flex flex-col items-center"
                style={{ background: "linear-gradient(180deg, #0B1628 0%, #0D1F3C 100%)" }}
            >
                <FormHeader />
                <PartnerCards />
                <PartnerForm />
            </section>
        </>
    );
}
