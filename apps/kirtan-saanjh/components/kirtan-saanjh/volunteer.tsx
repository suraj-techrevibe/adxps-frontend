"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { HeartHandshakeIcon, Loader2Icon, UsersIcon, MusicIcon, CameraIcon } from "lucide-react";
import { toast } from "sonner";
import { useGetSectionContentQuery } from "@/store/api/kirtanSaanjhApi";

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@workspace/ui/components/form";
import { FieldBox } from "@workspace/ui/components/field-box";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@workspace/ui/components/select";
import { PhoneInput } from "@workspace/ui/components/phone-input";
import { isValidPhoneNumber } from "@workspace/ui/components/phone-input";
import { useCreateVolunteerMutation } from "@/store/api/kirtanSaanjhApi";

interface VolunteerContent {
    sideHeading?: string;
    sideTitle?: string;
    benefits?: { icon: string; text: string }[];
    formLabel?: string;
    formTitle?: string;
    formDescription?: string;
    helpAreas?: string[];
    buttonText?: string;
}

const DEFAULT_HELP_AREAS = [
    "Stage & Sound Setup",
    "Hospitality & Welcome",
    "Music & Kirtan",
    "Photography & Video",
    "Community Outreach",
    "Other",
] as const;

const DEFAULT_BENEFITS = [
    { icon: "Users", text: "Be part of a growing community" },
    { icon: "Music", text: "Share your gifts and talents" },
    { icon: "Camera", text: "Create lasting memories" },
];

const ICON_MAP: Record<string, typeof UsersIcon> = {
    Users: UsersIcon,
    Music: MusicIcon,
    Camera: CameraIcon,
    HeartHandshake: HeartHandshakeIcon,
};

function getIcon(name: string | undefined, fallback: typeof UsersIcon): typeof UsersIcon {
    return (name && ICON_MAP[name]) || fallback;
}

const volunteerSchema = z.object({
    firstName: z.string().trim().nonempty({ message: "First name is required" }),
    contactNumber: z.string().refine((value) => isValidPhoneNumber(value), { message: "Please enter a valid phone number" }),
    email: z.string().trim().nonempty({ message: "Email is required" }).email({ message: "Invalid email address" }),
    helpArea: z.string().nonempty({ message: "Please select where you'd like to help" }),
    notes: z.string().optional(),
});

type VolunteerFormValues = z.infer<typeof volunteerSchema>;

export default function KirtanVolunteerForm(): React.ReactElement {
    const [createVolunteer, { isLoading }] = useCreateVolunteerMutation();
    const { data: content } = useGetSectionContentQuery("volunteer");
    const c = (content?.data ?? {}) as VolunteerContent;


    const helpAreas = (c.helpAreas ?? DEFAULT_HELP_AREAS) as readonly string[];
    const benefits = (c.benefits ?? DEFAULT_BENEFITS).map((b) => ({
        ...b,
        Icon: getIcon(b.icon, UsersIcon),
    }));

    const form = useForm<VolunteerFormValues>({
        mode: "onSubmit",
        defaultValues: {
            firstName: "",
            contactNumber: "",
            email: "",
            helpArea: "",
            notes: "",
        },
        resolver: zodResolver(volunteerSchema),
    });

    async function handleSubmit(data: VolunteerFormValues) {
        try {
            await createVolunteer(data).unwrap();
            toast.success("Thank you for registering!", {
                description: "We'll reach out before the next gathering.",
            });
            form.reset();
        } catch (err: unknown) {
            const status = (err as { status?: number })?.status;
            if (status === 409) {
                toast.error("Already registered", {
                    description: "This email has already been registered as a volunteer.",
                });
            } else {
                toast.error("Something went wrong", {
                    description: "Please try again or contact us directly.",
                });
            }
        }
    }

    return (
        <section id="volunteer" className="w-full flex flex-col items-center">
            <div className="w-full mx-auto flex flex-col lg:flex-row">
                {/* Left — Content panel */}
                <div className="w-full lg:flex-1 flex justify-end items-center px-8 md:px-12 py-12 md:py-14" style={{ backgroundColor: "#0D1F3C" }}>
                    <div className="max-w-lg">
                        <div className="flex items-center gap-3 mb-5">
                            <HeartHandshakeIcon className="size-7" style={{ color: "#D4AF6A" }} />
                            <span className="text-xs font-bold tracking-[0.25em] uppercase" style={{ color: "#D4AF6A" }}>
                                {c.sideHeading || "Why Volunteer?"}
                            </span>
                        </div>

                        <h3 className="text-3xl md:text-4xl font-semibold leading-tight text-white mb-5">
                            {c.sideTitle || "Your time creates community."}
                        </h3>

                        <div className="space-y-5">
                            {benefits.map((item) => (
                                <div key={item.text} className="flex items-start gap-4">
                                    <div className="size-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                                        style={{ backgroundColor: "rgba(212,175,106,0.15)" }}>
                                        <item.Icon className="size-5" style={{ color: "#D4AF6A" }} />
                                    </div>
                                    <div>
                                        <p className="text-white/90 text-base leading-relaxed">{item.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right — Form panel */}
                <div className="w-full lg:flex-1 flex items-center justify-center px-6 py-12 md:py-14 md:px-10 bg-[#F5EDD8]">
                    <div className="w-full max-w-lg">
                        <div className="mb-6 border-l-4 border-[#F7941E] pl-4">
                            <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#F7941E] mb-2">
                                {c.formLabel || "Volunteer With Us"}
                            </p>
                            <h2 className="text-4xl md:text-5xl font-semibold text-[#1a1a4e] leading-tight">
                                {c.formTitle || "Put your hand up."}
                            </h2>
                        </div>
                        <p className="text-base md:text-lg text-[#1a1a4e]/70 leading-relaxed mb-8 pl-4">
                            {c.formDescription || "Tell us a little about yourself and where you'd like to help. We'll reach out before the next gathering."}
                        </p>

                        <Form {...form}>
                            <form
                                onSubmit={form.handleSubmit(handleSubmit)}
                                className="space-y-4"
                            >
                                <FormField
                                    control={form.control}
                                    name="firstName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FieldBox label="Full Name" className="focus-within:border-[#F7941E] rounded-xl border-[#D4C5B0]">
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter your full name"
                                                        {...field}
                                                        className="border-0 bg-transparent shadow-none p-0 focus-visible:ring-0"
                                                    />
                                                </FormControl>
                                            </FieldBox>
                                            <FormMessage className="text-xs" />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="contactNumber"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FieldBox label="Contact Number" className="focus-within:border-[#F7941E] rounded-xl border-[#D4C5B0]">
                                                <FormControl>
                                                    <PhoneInput
                                                        value={field.value}
                                                        onChange={field.onChange}
                                                        placeholder="Enter your contact number"
                                                        defaultCountry="AU"
                                                        className="w-full border-0 bg-transparent shadow-none p-0 focus-visible:ring-0"
                                                    />
                                                </FormControl>
                                            </FieldBox>
                                            <FormMessage className="text-xs" />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FieldBox label="Email" className="focus-within:border-[#F7941E] rounded-xl border-[#D4C5B0]">
                                                <FormControl>
                                                    <Input
                                                        type="email"
                                                        placeholder="Enter your email address"
                                                        {...field}
                                                        className="border-0 bg-transparent shadow-none p-0 focus-visible:ring-0"
                                                    />
                                                </FormControl>
                                            </FieldBox>
                                            <FormMessage className="text-xs" />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="helpArea"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FieldBox label="Where would you like to help?" className="focus-within:border-[#F7941E] rounded-xl border-[#D4C5B0]">
                                                <FormControl>
                                                    <Select onValueChange={field.onChange} value={field.value}>
                                                        <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
                                                            <SelectValue placeholder="Select an area" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {helpAreas.map((area) => (
                                                                <SelectItem key={area} value={area}>{area}</SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                </FormControl>
                                            </FieldBox>
                                            <FormMessage className="text-xs" />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="notes"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FieldBox label="Anything else you&apos;d like us to know?" className="focus-within:border-[#F7941E] rounded-xl border-[#D4C5B0]">
                                                <FormControl>
                                                    <Textarea
                                                        rows={3}
                                                        placeholder="Optional — share any relevant experience or ideas"
                                                        {...field}
                                                        className="border-0 bg-transparent shadow-none p-0 focus-visible:ring-0 resize-none"
                                                    />
                                                </FormControl>
                                            </FieldBox>
                                            <FormMessage className="text-xs" />
                                        </FormItem>
                                    )}
                                />

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full h-12 rounded-xl bg-[#1a1a4e] text-white font-semibold uppercase tracking-[0.18em] text-sm hover:bg-[#2a2a6e] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                >
                                        {isLoading ? (
                                        <Loader2Icon className="size-4 animate-spin" />
                                    ) : (
                                        <>
                                            <HeartHandshakeIcon className="size-4" />
                                            {c.buttonText || "Register to Volunteer"}
                                        </>
                                    )}
                                </button>

                                <p className="text-xs text-[#1a1a4e]/60 leading-relaxed text-center pt-2">
                                    By registering, you agree to the{" "}
                                    <Link
                                        href="/policies?tab=volunteer-agreement"
                                        target="_blank"
                                        className="text-[#F7941E] hover:underline font-semibold"
                                    >
                                        Volunteer Agreement
                                    </Link>
                                    .
                                </p>
                            </form>
                        </Form>
                    </div>
                </div>
            </div>
        </section>
    );
}
