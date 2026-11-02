"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2Icon } from "lucide-react";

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
import { Button } from "@workspace/ui/components/button";
import { FieldBox } from "@workspace/ui/components/field-box";

import { formSchema, type FormValues, PARTNER_TYPES } from "./constants";
import { useCreatePartnerMutation } from "@/store/api/kirtanSaanjhApi";

const fieldBoxCls = "focus-within:border-[#F7941E] [&_legend]:text-white/60";
const fieldInputCls = "border-0 bg-transparent shadow-none p-0 focus-visible:ring-0 text-white";

export default function PartnerForm(): React.ReactElement {
    const [createPartner, { isLoading }] = useCreatePartnerMutation();

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            firstName: "", organisationName: "", email: "",
            organisationDetails: "", website: "", partnerType: "",
            interestMessage: "", notes: "",
        },
    });

    const onSubmit = async (data: FormValues): Promise<void> => {
        try {
            await createPartner(data).unwrap();
            toast.success("Application submitted!", {
                description: "We'll review your application and get back to you soon.",
            });
            form.reset();
        } catch (err: unknown) {
            const status = (err as { status?: number })?.status;
            if (status === 409) {
                toast.error("Already submitted", {
                    description: "This email has already been used for a partner application.",
                });
            } else {
                toast.error("Something went wrong", {
                    description: "Please try again or contact us directly.",
                });
            }
        }
    };

    return (
        <div className="w-full max-w-3xl rounded-2xl p-5 md:p-8"
            style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(8px)",
            }}
        >
            {/* Form card header */}
            <div className="mb-6">
                <p className="font-semibold text-sm mb-0.5" style={{ color: "#F59E0BCC" }}>
                    Personal Information
                </p>
                <p className="text-xs" style={{ color: "#F59E0BCC" }}>
                    Provide your identification and personal information as requested.
                </p>
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">

                    {/* Row 1: First Name + Organisation Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField control={form.control} name="firstName" render={({ field }) => (
                            <FormItem>
                                <FieldBox label="First Name" className={fieldBoxCls}>
                                    <FormControl>
                                        <Input placeholder="Enter your first name" {...field} className={fieldInputCls} />
                                    </FormControl>
                                </FieldBox>
                                <FormMessage />
                            </FormItem>
                        )} />

                        <FormField control={form.control} name="organisationName" render={({ field }) => (
                            <FormItem>
                                <FieldBox label="Organisation Name" className={fieldBoxCls}>
                                    <FormControl>
                                        <Input placeholder="Enter your organisation /company name" {...field} className={fieldInputCls} />
                                    </FormControl>
                                </FieldBox>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>

                    {/* Row 2: Email + Organisation Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem>
                                <FieldBox label="Email" className={fieldBoxCls}>
                                    <FormControl>
                                        <Input type="email" placeholder="Enter email address" {...field} className={fieldInputCls} />
                                    </FormControl>
                                </FieldBox>
                                <FormMessage />
                            </FormItem>
                        )} />

                        <FormField control={form.control} name="organisationDetails" render={({ field }) => (
                            <FormItem>
                                <FieldBox label="Organisation Details" className={fieldBoxCls}>
                                    <FormControl>
                                        <Input placeholder="Enter your organisation /company name" {...field} className={fieldInputCls} />
                                    </FormControl>
                                </FieldBox>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>

                    {/* Row 3: Website + Partner Type */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField control={form.control} name="website" render={({ field }) => (
                            <FormItem>
                                <FieldBox label="Website (Optional)" className={fieldBoxCls}>
                                    <FormControl>
                                        <Input placeholder="https://yourwebsite.com" {...field} className={fieldInputCls} />
                                    </FormControl>
                                </FieldBox>
                                <FormMessage />
                            </FormItem>
                        )} />

                        <FormField control={form.control} name="partnerType" render={({ field }) => (
                            <FormItem>
                                <FieldBox label="Partner Type" className={fieldBoxCls}>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger className="border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0 text-white">
                                                <SelectValue placeholder="Select partner type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent className="bg-[#0D1F3C] border border-white/15 text-white">
                                            {PARTNER_TYPES.map((p) => (
                                                <SelectItem key={p.title} value={p.title} className="focus:bg-white/10 focus:text-white">
                                                    {p.title}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </FieldBox>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>

                    {/* Interest message */}
                    <FormField control={form.control} name="interestMessage" render={({ field }) => (
                        <FormItem>
                            <FieldBox label="Tell us about your interest in partnering" className={fieldBoxCls}>
                                <FormControl>
                                    <Textarea
                                        placeholder="Tell us how you'd like to support Kirtan Saanjh and why you'd like to partner with us."
                                        rows={4}
                                        {...field}
                                        className={fieldInputCls}
                                    />
                                </FormControl>
                            </FieldBox>
                            <FormMessage />
                        </FormItem>
                    )} />

                    {/* Notes */}
                    <FormField control={form.control} name="notes" render={({ field }) => (
                        <FormItem>
                            <FieldBox label="Anything else you'd like us to know?" className={fieldBoxCls}>
                                <FormControl>
                                    <Textarea
                                        placeholder="Optional"
                                        rows={4}
                                        {...field}
                                        className={fieldInputCls}
                                    />
                                </FormControl>
                            </FieldBox>
                            <FormMessage />
                        </FormItem>
                    )} />

                    {/* HORAC note box */}
                    <div className="flex items-start gap-3 rounded-xl px-5 py-4"
                        style={{
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.1)",
                        }}
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-0.5">
                            <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
                                stroke="#E8A020" strokeWidth="1.5" fill="none" />
                            <path d="M8 12C8 12 9.5 15 12 15C14.5 15 16 12 16 12" stroke="#E8A020" strokeWidth="1.5" strokeLinecap="round" />
                            <circle cx="9" cy="9.5" r="1" fill="#E8A020" />
                            <circle cx="15" cy="9.5" r="1" fill="#E8A020" />
                        </svg>
                        <div>
                            <p className="text-[#F7941E] text-xs font-semibold leading-snug mb-0.5">
                                A Share Of Every Event Is Dedicated To Supporting The Children Of HORAC Nepal.
                            </p>
                            <p className="text-white/60 text-xs">
                                Together, We Celebrate Devotion And Create Lasting Impact.
                            </p>
                        </div>
                    </div>

                    {/* Submit */}
                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full rounded-xl font-bold uppercase tracking-[0.18em] text-xs py-5 mt-1 hover:opacity-90 transition-opacity border-none"
                        style={{ background: "#E8A020", color: "#ffffff" }}
                    >
                        {isLoading ? (
                            <Loader2Icon className="size-4 animate-spin" />
                        ) : (
                            "Submit Application"
                        )}
                    </Button>

                    {/* Tagline */}
                    <p className="text-center text-white text-[0.65rem] uppercase tracking-[0.2em] mt-1">
                        One Purpose. One Community. One Heart.
                    </p>
                </form>
            </Form>
        </div>
    );
}
