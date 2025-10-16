import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { CheckIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";

export const metadata: Metadata = {
  title: "College Admissions - AD Consult",
  description:
    "Get comprehensive college admission information with AD Consult. Expert guidance to help you navigate applications and requirements.",
};

export default function CollegeAdmissionsPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">College Admissions</h1>

        <Image
          unoptimized={true}
          alt="college-admissions"
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNZv1PZyEPhlYHqvMnmUpOz7CR0XSa1Ikj2uTK"
          width={480}
          height={480}
          className="w-full h-auto aspect-video rounded-xl border shadow-sm object-cover"
        />

        <p className="text-muted-foreground">
          Are you aspiring to study at a renowned college or university in
          Australia but feeling overwhelmed by the complexities of the admission
          process? Look no further! AD Consult, a leading visa and migration
          company based in Australia, is here to assist you every step of the
          way. With our expertise and personalized approach, we can make your
          dream of studying in Australia a reality.
        </p>

        <p className="text-muted-foreground">
          At AD Consult, we understand that each student&apos;s educational
          journey is unique. That&apos;s why our team of expert consultants is
          dedicated to providing tailored guidance that aligns with your
          academic and career goals. Whether you&apos;re a recent high school
          graduate seeking undergraduate programs or a working professional
          aiming for postgraduate studies, we have the knowledge and resources
          to match you with the ideal college or university in Australia.
        </p>

        <p className="text-muted-foreground">
          Navigating the college and university admission process can be
          complex, especially for international students. Our team at AD Consult
          is well-versed in the intricacies of the Australian education system
          and visa requirements. We will ensure that your application is
          meticulously prepared, highlighting your strengths and
          accomplishments. From assisting with document preparation to helping
          you meet deadlines, we take care of the details, allowing you to focus
          on your studies and future career.
        </p>

        <p className="text-muted-foreground">
          AD Consult&apos;s commitment to your success doesn&apos;t end with
          securing admission to a college or university. We offer ongoing
          support to ensure a smooth transition to student life in Australia.
          From accommodation assistance to providing insights into the local
          culture, we’ll help you settle into your new environment comfortably.
        </p>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Why us?</h1>

        <ul className="text-muted-foreground space-y-2">
          <li className="flex items-center gap-2">
            <CheckIcon className="size-4" />
            Personalized support and guidance throughout the admissions process.
          </li>
          <li className="flex items-center gap-2">
            <CheckIcon className="size-4" />
            Scholarship Opportunity
          </li>
          <li className="flex items-center gap-2">
            <CheckIcon className="size-4" />
            Timely and efficient handling of applications and documentation.
          </li>
          <li className="flex items-center gap-2">
            <CheckIcon className="size-4" />
            Stress-free visa application process with a high success rate.
          </li>
        </ul>
      </div>

      <Link prefetch={false} href="/book-appointment">
        <Button>Book an appointment</Button>
      </Link>
    </section>
  );
}
