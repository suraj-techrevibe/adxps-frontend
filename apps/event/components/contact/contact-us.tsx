"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";

import {
    Mail,
    Phone,
    MapPin,
    MessageCircle,
    Twitter,
    Instagram,
    Linkedin,
    CheckCircle,
    Loader,
} from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import { Label } from "@workspace/ui/components/label";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { ContactFormData, contactSchema } from "@/schemas/contact-us";
import { useSendMessageMutation } from "@/store/api/contact-us-api";
import { toast } from "@workspace/ui/components/sonner";
import { footerSocials } from "@/constants/footer-links";
import Link from "next/link";

export const contactInfo = {
    heading: "Contact Us",
    subheading: "Get in Touch",
    description:
        "Have questions or want to get involved? We'd love to hear from you. Fill out the form below and we'll get back to you as soon as possible.",
    email: "info@adxps.com.au",
    phone: "+61 (02) 9059 8258",
    address: "52P2+HP Parramatta, New South Wales, Australia",
    whatsapp: "Chat on WhatsApp",
    whatsappHref: "https://wa.me/61290598258",
    socials: [
        { label: "Twitter / X", href: "#" },
        { label: "Instagram", href: "#" },
        { label: "LinkedIn", href: "#" },
    ],
} as const;

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
    "Twitter / X": <Twitter size={15} />,
    Instagram: <Instagram size={15} />,
    LinkedIn: <Linkedin size={15} />,
};

interface FieldProps {
    label: string;
    error?: string;
    children: React.ReactNode;
}

function Field({ label, error, children }: FieldProps) {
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

export function ContactSection() {
    const [submitted, setSubmitted] = useState(false);
    const [sendMessage] = useSendMessageMutation();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
        defaultValues: { phone: "+61" },
    });

    const onSubmit = async (data: ContactFormData) => {

        try {

            await sendMessage(data);

            toast.success("Message sent successfully!");

            setSubmitted(true);
            reset();

        } catch (error) {

            toast.error("Failed to send message. Please try again later.");
        }

    };

    return (
        <section
            id="contact"
            className="w-full min-h-screen  px-6 py-20 flex flex-col items-center justify-center"
        >
            {/* ── Header ── */}
            <RevealWrapper>
                <div className="text-center max-w-xl mx-auto mb-12">
                    <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#f5a623] mb-3">
                        {contactInfo.subheading}
                    </p>
                    <h2 className="scroll-m-20 text-3xl md:text-4xl font-serif font-normal tracking-tight text-foreground leading-snug">
                        {contactInfo.heading}
                    </h2>
                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                        {contactInfo.description}
                    </p>
                </div>
            </RevealWrapper>

            {/* ── Card ── */}
            <RevealWrapper>
                <div className="w-full max-w-4xl bg-card rounded-2xl shadow-sm border border-border grid grid-cols-1 md:grid-cols-[280px_1fr]">

                    {/* ── Left: Contact Info ── */}
                    <div className="bg-[#1e2a6e] rounded-2xl md:rounded-r-none p-8 flex flex-col gap-6">
                        <h3 className="text-base font-semibold text-white">
                            Contact Information
                        </h3>

                        <ul className="flex flex-col gap-4">
                            <li className="flex items-start gap-3 text-sm text-blue-100">
                                <Mail size={16} className="mt-0.5 text-[#f5a623] shrink-0" />
                                <span>{contactInfo.email}</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-blue-100">
                                <Phone size={16} className="mt-0.5 text-[#f5a623] shrink-0" />
                                <span>{contactInfo.phone}</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-blue-100">
                                <MapPin size={16} className="mt-0.5 text-[#f5a623] shrink-0" />
                                <span>{contactInfo.address}</span>
                            </li>
                            <li>
                                <a
                                    href={contactInfo.whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 text-sm text-blue-100 hover:text-white transition-colors"
                                >
                                    <MessageCircle size={16} className="text-[#f5a623] shrink-0" />
                                    <span>{contactInfo.whatsapp}</span>
                                </a>
                            </li>
                        </ul>

                        {/* Socials */}
                        <div className="flex gap-3 justify-center items-center mt-auto pt-4">

                            {footerSocials.map((social) => (
                                <Link
                                    key={social.label}
                                    prefetch={false}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className=" bg-white rounded-full p-1 text-black hover:text-blue-900 transition-colors"
                                >
                                    <social.icon className="size-4" />
                                </Link>
                            ))}


                        </div>
                    </div>

                    {/* ── Right: Form ── */}
                    <div className="p-8">
                        {submitted ? (
                            <div className="h-full flex flex-col items-center justify-center gap-4 text-center py-8 animate-in zoom-in-75 duration-300">
                                <CheckCircle size={48} className="text-[#f5a623]" />
                                <div>
                                    <p className="text-lg font-serif font-normal text-foreground mb-1">
                                        Message Sent!
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        Thanks for reaching out. We'll get back to you shortly.
                                    </p>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setSubmitted(false)}
                                    className="mt-2"
                                >
                                    Send Another
                                </Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">

                                {/* Row 1: Name */}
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

                                {/* Row 2: Email + Phone */}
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
                                        <Input
                                            type="tel"
                                            placeholder="+61 400 000 000"
                                            {...register("phone")}
                                            className={errors.phone ? "border-destructive focus-visible:ring-destructive" : ""}
                                        />
                                    </Field>
                                </div>

                                {/* Message */}
                                <Field label="Message" error={errors.message?.message}>
                                    <Textarea
                                        rows={4}
                                        placeholder="Write your message…"
                                        {...register("message")}
                                        className={`resize-none ${errors.message ? "border-destructive focus-visible:ring-destructive" : ""}`}
                                    />
                                </Field>

                                {/* How can we help */}
                                <Field label="How can we help?" error={undefined}>
                                    <Input
                                        type="text"
                                        placeholder="Leave comments"
                                        {...register("helpType")}
                                    />
                                </Field>

                                {/* Submit */}
                                <div className="flex justify-end pt-1">
                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="bg-[#f5a623] hover:bg-[#e09610] text-black uppercase tracking-widest text-xs font-semibold px-8 rounded-none min-w-[140px]"
                                    >
                                        {isSubmitting ? (
                                            <Loader size={14} className="animate-spin" />
                                        ) : (
                                            "Send Message"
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