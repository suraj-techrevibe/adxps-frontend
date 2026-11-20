"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle, Loader, Users, Calendar, Globe } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import { Label } from "@workspace/ui/components/label";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { toast } from "@workspace/ui/components/sonner";
import { PhoneInput } from "@workspace/ui/components/phone-input";
import organizerSchema, { OrganizerFormData } from "@/schemas/organizer-form";
import { useSubmitOrganizerRequestMutation } from "@/store/api/eventApi";
import { OrganiserPortalLink } from "@/components/shared/organiser-portal-link";

function Field({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium text-muted-foreground tracking-wide uppercase">
                {label}
            </Label>
            {children}
            {error && (
                <p className="text-xs text-destructive animate-in fade-in slide-in-from-top-1 duration-200">
                    {error}
                </p>
            )}
        </div>
    );
}

export function BecomeOrganizerForm() {
    const [submitted, setSubmitted] = useState(false);
    const [submitRequest] = useSubmitOrganizerRequestMutation();

    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<OrganizerFormData>({
        resolver: zodResolver(organizerSchema),
        defaultValues: { phone: "" },
    });

    const onSubmit = async (data: OrganizerFormData) => {
        try {
            await submitRequest(data).unwrap();
            setSubmitted(true);
            reset();
        } catch {
            toast.error("Failed to submit application. Please try again.");
        }
    };

    return (
        <section className="w-full min-h-dvh px-6 py-20 flex flex-col items-center justify-center">

            {/* Header */}
            <RevealWrapper>
                <div className="text-center max-w-xl mx-auto mb-12">
                    <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#f5a623] mb-3">
                        Join Us
                    </p>
                    <h2 className="scroll-m-20 text-3xl md:text-4xl font-serif font-normal tracking-tight text-foreground leading-snug">
                        Become an Organiser
                    </h2>
                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                        Fill in the details below to register as an event organiser. Our team will review
                        your application and get back to you shortly.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 rounded-xl border border-[#f5a623]/30 bg-[#fff9ed] px-4 py-3">
                        <span className="text-sm text-foreground">Already an organiser?</span>
                        <Button asChild variant="outline" size="sm" className="border-[#f5a623] text-[#a96800] hover:bg-[#fff1cf]">
                            <OrganiserPortalLink>Enter your organiser portal</OrganiserPortalLink>
                        </Button>
                    </div>
                </div>
            </RevealWrapper>

            {/* Card */}
            <RevealWrapper>
                <div className="w-full max-w-4xl bg-card rounded-2xl shadow-sm border border-border grid grid-cols-1 md:grid-cols-[280px_1fr]">

                    {/* Left panel */}
                    <div className="order-2 bg-[#1e2a6e] rounded-2xl md:order-1 md:rounded-r-none p-8 flex flex-col gap-8">
                        <div>
                            <h3 className="text-base font-semibold text-white mb-1">
                                Why become an organiser?
                            </h3>
                            <p className="text-xs text-blue-100/70 leading-relaxed">
                                Join our growing community of event professionals.
                            </p>
                        </div>

                        <ul className="flex flex-col gap-5">
                            <li className="flex items-start gap-3 text-sm text-blue-100">
                                <Users size={16} className="mt-0.5 text-[#f5a623] shrink-0" />
                                <span>Reach a wider audience and grow your event brand</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-blue-100">
                                <Calendar size={16} className="mt-0.5 text-[#f5a623] shrink-0" />
                                <span>Manage all your events from a single dashboard</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-blue-100">
                                <Globe size={16} className="mt-0.5 text-[#f5a623] shrink-0" />
                                <span>Seamless ticketing and booking management</span>
                            </li>
                        </ul>

                        <div className="mt-auto pt-4">
                            <p className="text-xs text-blue-100/50 leading-relaxed">
                                Applications are reviewed within 2–3 business days. You&apos;ll receive an
                                email once your account is approved.
                            </p>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="order-1 p-8 md:order-2">
                        {submitted ? (
                            <div className="h-full flex flex-col items-center justify-center gap-4 text-center py-8 animate-in zoom-in-75 duration-300">
                                <CheckCircle size={48} className="text-[#f5a623]" />
                                <div>
                                    <p className="text-lg font-serif font-normal text-foreground mb-1">
                                        Application Submitted!
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        Thank you for applying. We&apos;ll review your details and reach out within 2–3 business days.
                                    </p>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setSubmitted(false)}
                                    className="mt-2"
                                >
                                    Submit Another
                                </Button>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                noValidate
                                className="flex flex-col gap-5"
                            >
                                {/* Name */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <Field label="First Name" error={errors.firstName?.message}>
                                        <Input
                                            placeholder="Jane"
                                            {...register("firstName")}
                                            className={errors.firstName ? "border-destructive focus-visible:ring-destructive" : ""}
                                        />
                                    </Field>
                                    <Field label="Last Name" error={errors.lastName?.message}>
                                        <Input
                                            placeholder="Smith"
                                            {...register("lastName")}
                                            className={errors.lastName ? "border-destructive focus-visible:ring-destructive" : ""}
                                        />
                                    </Field>
                                </div>

                                {/* Email + Phone */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <Field label="Email" error={errors.email?.message}>
                                        <Input
                                            type="email"
                                            placeholder="jane@example.com"
                                            {...register("email")}
                                            className={errors.email ? "border-destructive focus-visible:ring-destructive" : ""}
                                        />
                                    </Field>
                                    <Field label="Phone Number" error={errors.phone?.message}>
                                        <Controller
                                            control={control}
                                            name="phone"
                                            render={({ field }) => (
                                                <PhoneInput
                                                    value={field.value}
                                                    onChange={field.onChange}
                                                    placeholder="Enter phone number"
                                                    defaultCountry="AU"
                                                    className="w-full"
                                                />
                                            )}
                                        />
                                    </Field>
                                </div>

                                {/* Organisation Name + Type */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <Field label="Organisation / Name" error={errors.organizationName?.message}>
                                        <Input
                                            placeholder="Acme Events"
                                            {...register("organizationName")}
                                            className={errors.organizationName ? "border-destructive focus-visible:ring-destructive" : ""}
                                        />
                                    </Field>
                                    <Field label="Organisation Type" error={errors.organizationType?.message}>
                                        <select
                                            {...register("organizationType")}
                                            className={`flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 ${errors.organizationType
                                                ? "border-destructive focus-visible:ring-destructive"
                                                : "border-input focus-visible:ring-ring"
                                                }`}
                                        >
                                            <option value="">Select type…</option>
                                            <option value="charity">Charity / Not-for-Profit</option>
                                            <option value="corporate">Corporate</option>
                                            <option value="community">Community / Arts & Culture</option>
                                            <option value="individual">Individual / Creator</option>
                                        </select>
                                    </Field>
                                </div>

                                {/* Events description */}
                                <Field label="What type of events do you plan to organise?" error={errors.eventsDescription?.message}>
                                    <Textarea
                                        rows={3}
                                        placeholder="Describe the events you plan to run — concerts, sports days, corporate workshops, etc."
                                        {...register("eventsDescription")}
                                        className={`resize-none ${errors.eventsDescription ? "border-destructive focus-visible:ring-destructive" : ""}`}
                                    />
                                </Field>

                                {/* Events per year + Website */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <Field label="Expected Events Per Year" error={errors.eventsPerYear?.message}>
                                        <select
                                            {...register("eventsPerYear")}
                                            className={`flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 ${errors.eventsPerYear
                                                ? "border-destructive focus-visible:ring-destructive"
                                                : "border-input focus-visible:ring-ring"
                                                }`}
                                        >
                                            <option value="">Select range…</option>
                                            <option value="1-5">1 – 5</option>
                                            <option value="6-10">6 – 10</option>
                                            <option value="11-20">11 – 20</option>
                                            <option value="20+">20+</option>
                                        </select>
                                    </Field>
                                    <Field label="Website / Social (optional)" error={errors.website?.message}>
                                        <Input
                                            type="url"
                                            placeholder="https://yourwebsite.com"
                                            {...register("website")}
                                            className={errors.website ? "border-destructive focus-visible:ring-destructive" : ""}
                                        />
                                    </Field>
                                </div>

                                {/* Additional info */}
                                <Field label="Anything else you'd like us to know? (optional)" error={errors.additionalInfo?.message}>
                                    <Textarea
                                        rows={2}
                                        placeholder="Optional additional notes…"
                                        {...register("additionalInfo")}
                                        className="resize-none"
                                    />
                                </Field>

                                {/* Terms */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="flex items-start gap-2.5 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            {...register("agreeToTerms")}
                                            className="mt-0.5 h-4 w-4 rounded border-input accent-[#f5a623]"
                                        />
                                        <span className="text-xs text-muted-foreground leading-relaxed">
                                            I agree to the{" "}
                                            <a href="/terms-of-service" className="underline hover:text-foreground transition-colors">
                                                Terms of Service
                                            </a>{" "}
                                            and{" "}
                                            <a href="/privacy-policy" className="underline hover:text-foreground transition-colors">
                                                Privacy Policy
                                            </a>
                                            .
                                        </span>
                                    </label>
                                    {errors.agreeToTerms && (
                                        <p className="text-xs text-destructive animate-in fade-in slide-in-from-top-1 duration-200">
                                            {errors.agreeToTerms.message}
                                        </p>
                                    )}
                                </div>

                                {/* Submit */}
                                <div className="flex justify-end pt-1">
                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="bg-[#f5a623] hover:bg-[#e09610] text-black uppercase tracking-widest text-xs font-semibold px-8 rounded-none min-w-[160px]"
                                    >
                                        {isSubmitting ? (
                                            <Loader size={14} className="animate-spin" />
                                        ) : (
                                            "Submit Application"
                                        )}
                                    </Button>
                                </div>
                            </form>
                        )}
                    </div>

                </div>
            </RevealWrapper>
        </section>
    );
}
