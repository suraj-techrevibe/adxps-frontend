import KirtanCommunitySection from '@/components/kirtan-saanjh/community'
import KirtanDonationSection from '@/components/kirtan-saanjh/contribution'
import KirtanGetInvolvedSection from '@/components/kirtan-saanjh/get-involved'
import KirtanSaanjhHero from '@/components/kirtan-saanjh/hero-section'
// import KirtanHoracSection from '@/components/kirtan-saanjh/kirtan-hora-section'
import KirtanWhySection from '@/components/kirtan-saanjh/misson-section'
import KirtanVolunteerForm from '@/components/kirtan-saanjh/volunteer'
import React from 'react'

const page = () => {
    return (
        <React.Fragment>
            <KirtanSaanjhHero />
            <KirtanWhySection />
            <KirtanGetInvolvedSection />

            <KirtanVolunteerForm />
            <KirtanDonationSection />
            <KirtanCommunitySection />

        </React.Fragment>
    )
}

export default page