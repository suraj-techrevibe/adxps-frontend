import React from "react";

import { EventsOfTheMonthSection } from "@/components/landing/events-of-the-month-section";
import { EventsByFilterSection } from "@/components/landing/events-by-filter-section";

export function EventsSectionWrapper() {
    return (
        <>
            {/* Events of the Month sits on the dark photo background */}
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

                <section id="events" className="relative z-10">
                    <EventsOfTheMonthSection />
                </section>
            </div>

            {/* Find Your Event sits on the default light page background */}
            <EventsByFilterSection />
        </>
    );
}
