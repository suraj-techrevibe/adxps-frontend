import React from "react";

import { EventsOfTheMonthSection } from "@/components/landing/events-of-the-month-section";
import { EventsByFilterSection } from "@/components/landing/events-by-filter-section";

export function EventsSectionWrapper() {
    return (
        <div
            className="relative w-full overflow-hidden"
            style={{
                backgroundImage: "url('/images/events-bg.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/75 z-0" />

            {/* Both sections sit on top of the same bg */}
            <section
                id="events"
                className="relative z-10">
                <EventsOfTheMonthSection />
                <EventsByFilterSection />
            </section>
        </div>
    );
}