import React from "react";
import { PickaxeIcon } from "lucide-react";

import { GeneralInquiryForm } from "@/components/shared/general-inquiry-form";

export function UnderDevelopment() {
  return (
    <section className="max-w-2xl px-6 py-12 mx-auto flex flex-col gap-4 items-center justify-center min-h-[100dvh]">
      <PickaxeIcon className="w-10 h-10" />
      <h2 className="text-4xl font-black text-center">Work in Progress</h2>

      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground text-center">
          We&apos;re currently working hard to bring you a better experience.
          This page isn&apos;t quite ready yet, but it will be soon!
        </p>
        <p className="text-sm text-muted-foreground text-center">
          Have a question or looking for something specific? Please fill out the
          inquiry form below while our team looks forward to serving your
          request.
        </p>
      </div>

      <GeneralInquiryForm />
    </section>
  );
}
