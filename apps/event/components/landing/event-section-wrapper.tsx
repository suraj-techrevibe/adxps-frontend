import React from "react";

import { CategorySection } from "@/components/landing/category-section";
import { EventsOfTheMonthSection } from "@/components/landing/events-of-the-month-section";
import { EventsByFilterSection } from "@/components/landing/events-by-filter-section";

export function EventsSectionWrapper() {
    return (
        <>
            <div id="events">
                <EventsOfTheMonthSection />
            </div>
            <CategorySection />
            <EventsByFilterSection />
        </>
    );
}