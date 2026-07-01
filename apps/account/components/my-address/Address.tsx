"use client";

import React, { useState } from "react";
import { MapPin, Plus, Pencil, Trash2, Home, Briefcase, X, Check } from "lucide-react";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useAddAddressMutation, useUpdateAddressMutation, useDeleteAddressMutation, useSetDefaultAddressMutation } from "@/store/api/user-api";
import { PhoneInput } from "@workspace/ui/components/phone-input";

type AddressType = "home" | "work" | "other";

interface Address {
    id: string;
    label: AddressType;
    name: string;
    phone: string;
    line1: string;
    line2: string;
    city: string;
    state: string;
    zip: string;
    isDefault: boolean;
}

const LABEL_ICONS: Record<AddressType, React.ReactNode> = {
    home: <Home size={13} strokeWidth={1.8} />,
    work: <Briefcase size={13} strokeWidth={1.8} />,
    other: <MapPin size={13} strokeWidth={1.8} />,
};

const INITIAL_ADDRESSES: Address[] = [
    {
        id: "1",
        label: "home",
        name: "Alicii Virgo",
        phone: "9000000000000000",
        line1: "123 Anywhere St",
        line2: "Apt 4B",
        city: "New York",
        state: "NY",
        zip: "10001",
        isDefault: true,
    },
    {
        id: "2",
        label: "work",
        name: "Alicii Virgo",
        phone: "9000000000000001",
        line1: "456 Office Blvd",
        line2: "",
        city: "Brooklyn",
        state: "NY",
        zip: "11201",
        isDefault: false,
    },
];

const EMPTY_FORM: Omit<Address, "id" | "isDefault"> = {
    label: "home",
    name: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    zip: "",
};

function Field({ label, value, onChange, placeholder, required }: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
    required?: boolean;
}) {
    return (
        <div>
            <label className="block text-[11px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">
                {label} {required && <span className="text-amber-400">*</span>}
            </label>
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 placeholder-gray-300 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition"
            />
        </div>
    );
}

function PhoneField({ label, value, onChange, required }: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    required?: boolean;
}) {
    return (
        <div>
            <label className="block text-[11px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">
                {label} {required && <span className="text-amber-400">*</span>}
            </label>
            <PhoneInput
                value={value}
                onChange={onChange}
                placeholder="Enter phone number"
                defaultCountry="AU"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 placeholder-gray-300 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition"
            />
        </div>
    );
}

function AddressCard({ address, onEdit, onDelete, onSetDefault }: {
    address: Address;
    onEdit: () => void;
    onDelete: () => void;
    onSetDefault: () => void;
}) {
    return (
        <div className="rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-3">
            {/* Top row */}
            <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                    {/* Label badge */}
                    <span className="flex items-center gap-1 bg-amber-50 text-amber-500 text-[11px] font-semibold px-2.5 py-1 rounded-full capitalize">
                        {LABEL_ICONS[address.label]}
                        {address.label}
                    </span>
                    {address.isDefault && (
                        <span className="flex items-center gap-1 bg-green-50 text-green-600 text-[11px] font-semibold px-2.5 py-1 rounded-full">
                            <Check size={11} strokeWidth={2.5} />
                            Default
                        </span>
                    )}
                </div>
                {/* Actions */}
                <div className="flex items-center gap-1 shrink-0">
                    <button
                        onClick={onEdit}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-amber-400 hover:bg-amber-50 transition-colors"
                    >
                        <Pencil size={14} strokeWidth={1.8} />
                    </button>
                    <button
                        onClick={onDelete}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-50 transition-colors"
                    >
                        <Trash2 size={14} strokeWidth={1.8} />
                    </button>
                </div>
            </div>

            {/* Details */}
            <div className="space-y-0.5">
                <p className="text-sm font-semibold text-gray-800">{address.name}</p>
                <p className="text-xs text-gray-400">{address.phone}</p>
                <p className="text-xs text-gray-500 mt-1">
                    {address.line1}{address.line2 ? `, ${address.line2}` : ""}
                </p>
                <p className="text-xs text-gray-500">
                    {address.city}, {address.state} {address.zip}
                </p>
            </div>

            {/* Set default */}
            {!address.isDefault && (
                <button
                    onClick={onSetDefault}
                    className="self-start text-[11px] font-semibold text-amber-400 hover:opacity-75 transition-opacity"
                >
                    Set as default
                </button>
            )}
        </div>
    );
}

function AddressForm({ initial, onSave, onCancel }: {
    initial: Omit<Address, "id" | "isDefault">;
    onSave: (data: Omit<Address, "id" | "isDefault">) => void;
    onCancel: () => void;
}) {
    const [form, setForm] = useState(initial);
    const set = (key: keyof typeof form) => (v: string) =>
        setForm((p) => ({ ...p, [key]: v }));

    const LABELS: AddressType[] = ["home", "work", "other"];

    return (
        <div className="rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-4">
            {/* Label selector */}
            <div>
                <p className="text-[11px] font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    Address Type
                </p>
                <div className="flex gap-2">
                    {LABELS.map((l) => (
                        <button
                            key={l}
                            onClick={() => setForm((p) => ({ ...p, label: l }))}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors capitalize ${form.label === l
                                    ? "bg-amber-400 border-amber-400 text-white"
                                    : "border-gray-200 text-gray-400 hover:border-amber-300"
                                }`}
                        >
                            {LABEL_ICONS[l]}
                            {l}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field label="Full Name" value={form.name} onChange={set("name")} placeholder="Alicii Virgo" required />
                <PhoneField label="Phone" value={form.phone} onChange={set("phone")} required />
                <Field label="Address Line 1" value={form.line1} onChange={set("line1")} placeholder="123 Anywhere St" required />
                <Field label="Address Line 2" value={form.line2} onChange={set("line2")} placeholder="Apt, Suite (optional)" />
                <Field label="City" value={form.city} onChange={set("city")} placeholder="New York" required />
                <Field label="State" value={form.state} onChange={set("state")} placeholder="NY" required />
                <Field label="ZIP / Postal Code" value={form.zip} onChange={set("zip")} placeholder="10001" required />
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-3 pt-1">
                <button
                    onClick={onCancel}
                    className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-400 hover:text-gray-600 hover:bg-gray-50 border border-gray-200 transition-colors"
                >
                    <X size={14} strokeWidth={2} />
                    Cancel
                </button>
                <button
                    onClick={() => onSave(form)}
                    className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-semibold bg-amber-400 hover:bg-amber-500 text-white transition-colors"
                >
                    <Check size={14} strokeWidth={2.5} />
                    Save Address
                </button>
            </div>
        </div>
    );
}

function Address() {
    const profile = useAppSelector((state) => state.profile.info);
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);

    const [addAddress] = useAddAddressMutation();
    const [updateAddress] = useUpdateAddressMutation();
    const [deleteAddress] = useDeleteAddressMutation();
    const [setDefaultAddress] = useSetDefaultAddressMutation();

    const editingAddress = profile?.addresses?.find((a) => a.id === editId);

    function handleSaveNew(data: Omit<Address, "id" | "isDefault">) {
        addAddress(data);
        setShowForm(false);
    }

    function handleSaveEdit(data: Omit<Address, "id" | "isDefault">) {
        if (editId) {
            updateAddress({ addressId: editId, data });
            setEditId(null);
        }
    }

    function handleDelete(id: string) {
        deleteAddress(id);
    }

    function handleSetDefault(id: string) {
        setDefaultAddress(id);
    }

    return (
        <section className="w-full flex flex-col gap-6 min-h-screen">
            {/* Header */}
            <div className="flex items-start justify-between gap-3 max-sm:flex-col max-sm:items-stretch">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">My Address</h1>
                    <p className="text-xs text-gray-400 mt-0.5">
                        Manage your saved delivery addresses
                    </p>
                </div>
                {!showForm && !editId && (
                    <button
                        onClick={() => setShowForm(true)}
                        className="flex items-center justify-center gap-1.5 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors max-sm:w-full"
                    >
                        <Plus size={15} strokeWidth={2.5} />
                        Add Address
                    </button>
                )}
            </div>

            {/* Add form */}
            {showForm && (
                <AddressForm
                    initial={EMPTY_FORM}
                    onSave={handleSaveNew}
                    onCancel={() => setShowForm(false)}
                />
            )}

            {/* Address list */}
            {(!profile?.addresses || profile.addresses.length === 0) && !showForm ? (
                <div className="flex flex-col items-center justify-center py-16 gap-3 rounded-2xl border border-gray-100 shadow-sm">
                    <MapPin size={36} className="text-gray-200" strokeWidth={1.4} />
                    <p className="text-sm font-semibold text-gray-400">No addresses saved yet</p>
                    <button
                        onClick={() => setShowForm(true)}
                        className="text-xs font-semibold text-amber-400 hover:opacity-75 transition-opacity"
                    >
                        + Add your first address
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {profile?.addresses?.map((addr) =>
                        editId === addr.id && editingAddress ? (
                            <div key={addr.id} className="sm:col-span-2">
                                <AddressForm
                                    initial={{
                                        label: editingAddress.label,
                                        name: editingAddress.name,
                                        phone: editingAddress.phone,
                                        line1: editingAddress.line1,
                                        line2: editingAddress.line2,
                                        city: editingAddress.city,
                                        state: editingAddress.state,
                                        zip: editingAddress.zip,
                                    }}
                                    onSave={handleSaveEdit}
                                    onCancel={() => setEditId(null)}
                                />
                            </div>
                        ) : (
                            <AddressCard
                                key={addr.id}
                                address={addr}
                                onEdit={() => setEditId(addr.id)}
                                onDelete={() => handleDelete(addr.id)}
                                onSetDefault={() => handleSetDefault(addr.id)}
                            />
                        )
                    )}
                </div>
            )}
        </section>
    );
}

export default Address;