"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

function Toggle({ enabled, onChange }: {
    enabled: boolean;
    onChange: (v: boolean) => void;
}) {
    return (
        <button
            onClick={() => onChange(!enabled)}
            className="relative shrink-0 w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none"
            style={{ background: enabled ? "#ffba00" : "#d1d5db" }}
        >
            <span
                className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200"
                style={{ transform: enabled ? "translateX(24px)" : "translateX(0)" }}
            />
        </button>
    );
}

function Dropdown({ value, options, onChange }: {
    value: string;
    options: string[];
    onChange: (v: string) => void;
}) {
    const [open, setOpen] = useState(false);
    const divRef = React.useRef<HTMLDivElement>(null);
    React.useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (divRef.current && !divRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [divRef]);
    
    return (
        <div className="relative" ref={divRef}>
            <button
                onClick={() => setOpen((p) => !p)}
                className="flex items-center gap-3 bg-[#1e3a5f] hover:bg-[#1a3356] text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors min-w-[120px] justify-between"
            >
                {value}
                <ChevronDown size={15} strokeWidth={2} className={`transition-transform ${open ? "rotate-180" : ""}`} />
            </button>

            {open && (
                <div className="absolute right-0 top-full mt-1.5 bg-[#1e3a5f] rounded-xl shadow-lg overflow-hidden z-10 min-w-full">
                    {options.map((opt) => (
                        <button
                            key={opt}
                            onClick={() => { onChange(opt); setOpen(false); }}
                            className={`w-full px-4 py-2.5 text-sm font-medium text-left transition-colors ${opt === value
                                ? "text-white bg-[#ffba00]"
                                    : "text-blue-100 hover:bg-[#1a3356]"
                                }`}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

function SettingRow({ title, description, control }: {
    title: string;
    description: string;
    control: React.ReactNode;
}) {
    return (
        <div className="flex items-center justify-between gap-6 py-5 border-b border-[#e8dfd0] last:border-0">
            <div className="flex flex-col gap-0.5">
                <p className="text-sm font-semibold text-gray-900">{title}</p>
                <p className="text-sm text-gray-400">{description}</p>
            </div>
            <div className="shrink-0">{control}</div>
        </div>
    );
}

function NotificationSetting() {
    const [appearance, setAppearance] = useState("Light");
    const [language, setLanguage] = useState("English");

    const [settings, setSettings] = useState({
        twoFactor: true,
        pushNotification: true,
        websiteNotification: true,
        orderNotification: true,
        weeklyNotification: true,
        textMessages: false,
        callBeforeCheckout: true,
    });

    const toggle = (key: keyof typeof settings) =>
        setSettings((p) => ({ ...p, [key]: !p[key] }));

    return (
        <section className="w-full flex flex-col">
            <SettingRow
                title="Appearance"
                description="Customize how your theme locks on your device"
                control={
                    <Dropdown
                        value={appearance}
                        options={["Light", "Dark", "System"]}
                        onChange={setAppearance}
                    />
                }
            />

            <SettingRow
                title="Language"
                description="Select your language"
                control={
                    <Dropdown
                        value={language}
                        options={["English", "Spanish", "French", "German", "Arabic"]}
                        onChange={setLanguage}
                    />
                }
            />

            <SettingRow
                title="Two-factor Authentication"
                description="Keep your account secure by enabling 2FA via mail"
                control={
                    <Toggle enabled={settings.twoFactor} onChange={() => toggle("twoFactor")} />
                }
            />

            <SettingRow
                title="Push Notification"
                description="Receive push notification"
                control={
                    <Toggle enabled={settings.pushNotification} onChange={() => toggle("pushNotification")} />
                }
            />

            <SettingRow
                title="Website Notification"
                description="Post added to collection"
                control={
                    <Toggle enabled={settings.websiteNotification} onChange={() => toggle("websiteNotification")} />
                }
            />

            <SettingRow
                title="Order Notification"
                description="To inform the Order Status"
                control={
                    <Toggle enabled={settings.orderNotification} onChange={() => toggle("orderNotification")} />
                }
            />

            <SettingRow
                title="Weekly Notification"
                description="Various versions have evolved over the years, sometimes by accident, sometimes on purpose ."
                control={
                    <Toggle enabled={settings.weeklyNotification} onChange={() => toggle("weeklyNotification")} />
                }
            />

            <SettingRow
                title="Text messages"
                description="To Confirm your Order"
                control={
                    <Toggle enabled={settings.textMessages} onChange={() => toggle("textMessages")} />
                }
            />

            <SettingRow
                title="Call before checkout"
                description="We'll only call if there are pending changes"
                control={
                    <Toggle enabled={settings.callBeforeCheckout} onChange={() => toggle("callBeforeCheckout")} />
                }
            />
        </section>
    );
}

export default NotificationSetting;