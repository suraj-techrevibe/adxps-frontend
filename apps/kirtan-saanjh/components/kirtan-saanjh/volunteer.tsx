"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2Icon } from "lucide-react";
import { toast } from "sonner";

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@workspace/ui/components/select";
import { FieldBox } from "@workspace/ui/components/field-box";
import { useCreateVolunteerMutation } from "@/store/api/kirtanSaanjhApi";

const HELP_AREAS = [
    "Stage & Sound Setup",
    "Hospitality & Welcome",
    "Music & Kirtan",
    "Photography & Video",
    "Community Outreach",
    "Other",
] as const;

const volunteerSchema = z.object({
    firstName: z.string().trim().nonempty({ message: "First name is required" }),
    contactNumber: z.string().trim().nonempty({ message: "Contact number is required" }),
    email: z.string().trim().nonempty({ message: "Email is required" }).email({ message: "Invalid email address" }),
    helpArea: z.string().nonempty({ message: "Please select where you&apos;d like to help" }),
    notes: z.string().optional(),
});

type VolunteerFormValues = z.infer<typeof volunteerSchema>;

export default function KirtanVolunteerForm(): React.ReactElement {
    const [createVolunteer, { isLoading }] = useCreateVolunteerMutation();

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
        } catch {
            toast.error("Something went wrong", {
                description: "Please try again or contact us directly.",
            });
        }
    }

    return (
        <div>
            <section id="volunteer-form" className="relative w-full min-h-screen flex flex-col items-center justify-center px-6 py-16"
                style={{ background: "linear-gradient(180deg, #F3E2CE 0%, #A5A3C3 57.19%, #F3E2CE 100%)" }}>

                {/* Header */}
                <div className="text-center mb-10 max-w-3xl">
                    <p className="text-xs font-bold tracking-[0.25em] uppercase text-amber-500 mb-3">
                        Volunteer With Us
                    </p>
                    <h2 className="text-4xl md:text-5xl font-semibold text-[#1a1a4e] mb-4 leading-tight">
                        Put your hand up.
                    </h2>
                    <p className="text-lg md:text-xl text-[#1a1a4e]/80 leading-relaxed">
                        Tell us a little about yourself and where you&apos;d like to help. We&apos;ll reach out before the next gathering.
                    </p>
                </div>

                {/* Form */}
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(handleSubmit)}
                        className="w-full max-w-2xl rounded-2xl p-8 flex flex-col gap-5"
                        style={{ background: "rgba(180,170,210,0.35)", backdropFilter: "blur(10px)" }}
                    >
                        <div>
                            <p className="text-[#3a3a6e] font-semibold text-sm mb-0.5">Personal Information</p>
                            <p className="text-[#3a3a6e]/70 text-xs">Provide your identification and personal information as requested.</p>
                        </div>

                        {/* Row 1 */}
                        <div className="flex gap-4">
                            <FormField
                                control={form.control}
                                name="firstName"
                                render={({ field }) => (
                                    <FormItem className="flex-1">
                                        <FieldBox label="First Name" className="focus-within:border-[#1a1a4e]">
                                            <FormControl>
                                                <Input placeholder="Enter your first name" {...field} className="border-0 bg-transparent shadow-none p-0 focus-visible:ring-0" />
                                            </FormControl>
                                        </FieldBox>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="contactNumber"
                                render={({ field }) => (
                                    <FormItem className="flex-1">
                                        <FieldBox label="Contact Number" className="focus-within:border-[#1a1a4e]">
                                            <FormControl>
                                                <Input type="tel" placeholder="Enter your number" {...field} className="border-0 bg-transparent shadow-none p-0 focus-visible:ring-0" />
                                            </FormControl>
                                        </FieldBox>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        {/* Email */}
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FieldBox label="Email" className="focus-within:border-[#1a1a4e]">
                                        <FormControl>
                                            <Input type="email" placeholder="Enter email address" {...field} className="border-0 bg-transparent shadow-none p-0 focus-visible:ring-0" />
                                        </FormControl>
                                    </FieldBox>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Help area */}
                        <FormField
                            control={form.control}
                            name="helpArea"
                            render={({ field }) => (
                                <FormItem>
                                    <FieldBox label="Where would you like to help?" className="focus-within:border-[#1a1a4e]">
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <FormControl>
                                                <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
                                                    <SelectValue placeholder="Select an area" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {HELP_AREAS.map((area) => (
                                                    <SelectItem key={area} value={area}>{area}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </FieldBox>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Notes */}
                        <FormField
                            control={form.control}
                            name="notes"
                            render={({ field }) => (
                                <FormItem>
                                    <FieldBox label="Anything else you&apos;d like us to know?" className="focus-within:border-[#1a1a4e]">
                                        <FormControl>
                                            <Textarea rows={3} placeholder="Optional" {...field} className="border-0 bg-transparent shadow-none p-0 focus-visible:ring-0 resize-none" />
                                        </FormControl>
                                    </FieldBox>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="flex justify-center">
                        <button type="submit"
                            className="rounded-xl bg-[#1a1a4e] text-white font-semibold uppercase tracking-[0.18em] text-xs py-4 px-10 hover:opacity-90 transition-opacity mt-2 flex items-center justify-center gap-2"
                            disabled={isLoading}>
                            {isLoading ? (
                                <Loader2Icon className="size-4 animate-spin" />
                            ) : (
                                "Register to Volunteer"
                            )}
                        </button>
                        </div>
                    </form>
                </Form>
            </section>
        </div>
    );
}
