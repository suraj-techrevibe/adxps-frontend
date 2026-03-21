"use client";

import { format } from "date-fns";
import React, { useState } from "react";
import { useAppSelector } from "@/hooks/use-app-selector";
import { Pencil, Eye, EyeOff, Trash2 } from "lucide-react";
import { DeleteAccount } from "@/components/modals/DeleteAccount";

function EditableField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [editing, setEditing] = useState(false);

  return (
    <div className="flex items-center justify-between px-4 py-3 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex-1 min-w-0 pr-3">
        <p className="text-[11px] font-semibold text-gray-800 mb-0.5">{label}</p>
        {editing ? (
          <input
            autoFocus
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full text-sm text-gray-500 bg-transparent outline-none"
          />
        ) : (
          <p className="text-sm text-gray-400 truncate">{value || "-"}</p>
        )}
      </div>
      <button
        onClick={() => setEditing((p) => !p)}
        className="flex items-center gap-1 text-amber-400 text-xs font-semibold shrink-0 hover:opacity-75 transition-opacity"
      >
        <Pencil size={13} strokeWidth={2} />
        {editing ? "Done" : "Edit"}
      </button>
    </div>
  );
}


function PasswordInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [show, setShow] = useState(false);


  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-11 text-sm text-gray-700 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition"
        />
        <button
          type="button"
          onClick={() => setShow((p) => !p)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-500 transition-colors"
        >
          {show
            ? <EyeOff size={16} strokeWidth={1.6} />
            : <Eye size={16} strokeWidth={1.6} />}
        </button>
      </div>
    </div>
  );
}

function strengthMeta(pw: string) {
  if (!pw) return { label: "Strong", pct: 65, color: "#22c55e" };
  if (pw.length < 5) return { label: "Weak", pct: 25, color: "#ef4444" };
  if (pw.length < 8) return { label: "Fair", pct: 50, color: "#f59e0b" };
  if (pw.length < 12) return { label: "Good", pct: 75, color: "#3b82f6" };
  return { label: "Strong", pct: 100, color: "#22c55e" };
}

export function ProfileOverview() {
  const profile = useAppSelector((state) => state.profile.info);
  const [name, setName] = useState(profile?.name ?? "Alicii Virgo");
  const [phone, setPhone] = useState(profile?.phone ?? "9000000000000000");
  const [email, setEmail] = useState(profile?.email ?? "Account@gmail.com");
  const [photo, setPhoto] = useState<string | null>(profile?.avatar ?? null);

  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [twoFactor, setTwoFactor] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const strength = strengthMeta(newPw);

  return (
    <section className="w-full flex flex-col gap-10">
      <div>
        <h2 className="text-lg font-bold">Account Details</h2>
        {/* Profile picture */}
        <p className="text-xs text-gray-500 mb-3">Your Profile Picture</p>
        <div className="relative inline-block group">
          {photo && (
            <button
              onClick={() => setPhoto(null)}
              className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 transform hover:scale-110 z-10"
            >
              <Trash2 size={12} strokeWidth={2} className="text-white" />
            </button>
          )}
          <label
            htmlFor="photo-upload"
            className="inline-flex flex-col items-center justify-center w-[90px] h-[90px] rounded-2xl border-2 border-dashed border-gray-300 cursor-pointer mb-6 overflow-hidden hover:border-amber-300 transition-colors"
          >
            {photo ? (
              <img src={photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center gap-1.5 px-2">
                <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="4" stroke="#9ca3af" strokeWidth="1.4" />
                  <path d="M4 20c0-3.314 3.582-6 8-6s8 2.686 8 6" stroke="#9ca3af" strokeWidth="1.4" strokeLinecap="round" />
                  <circle cx="17.5" cy="6.5" r="3" fill="#fef3c7" stroke="#9ca3af" strokeWidth="1.3" />
                  <path d="M17.5 5.5v2M16.5 6.5h2" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
                <span className="text-[10px] text-gray-400 text-center leading-tight">
                  Upload your<br />photo
                </span>
              </div>
            )}
          </label>
        </div>
        <input
          id="photo-upload"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) setPhoto(URL.createObjectURL(file));
          }}
        />

        {/* Editable fields */}
        <div className="flex flex-col gap-3 mb-6">
          <EditableField label="Full Name" value={name} onChange={setName} />
          <EditableField label="Mobile Number" value={phone} onChange={setPhone} />
          <EditableField label="Email Address" value={email} onChange={setEmail} />
          {profile?.createdAt && (
            <div className="flex items-center px-4 py-3 rounded-2xl border border-gray-100 shadow-sm">
              <div>
                <p className="text-[11px] font-semibold text-gray-800 mb-0.5">Joined At</p>
                <p className="text-sm text-gray-400">{format(profile.createdAt, "PP")}</p>
              </div>
            </div>
          )}
        </div>
        <button className="bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-white text-sm font-semibold px-7 py-2.5 rounded-xl transition-colors">
          Save Changes
        </button>
      </div>
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-5">Security Settings</h2>
        <div className="flex flex-col gap-5 mb-6">
          <PasswordInput label="Current Password" value={currentPw} onChange={setCurrentPw} />
          <PasswordInput label="New Password" value={newPw} onChange={setNewPw} />

          {/* Strength bar */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Password Strength</span>
              <span className="text-sm font-semibold" style={{ color: strength.color }}>
                {strength.label}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-gray-200 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${strength.pct}%`, background: strength.color }}
              />
            </div>
          </div>

          {/* 2FA toggle */}
          <div className="flex items-center justify-between border border-gray-100 shadow-sm rounded-2xl px-4 py-3.5">
            <div>
              <p className="text-sm font-semibold text-gray-900">Two-factor Authentication</p>
              <p className="text-xs text-gray-400 mt-0.5">
                Add an extra layer of security to your account
              </p>
            </div>
            <button
              onClick={() => setTwoFactor((p) => !p)}
              className="relative shrink-0 w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none"
              style={{ background: twoFactor ? "#f59e0b" : "#d1d5db" }}
            >
              <span
                className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full shadow transition-transform duration-200"
                style={{
                  transform: twoFactor ? "translateX(20px)" : "translateX(0)",
                  background: "#ffffff"
                }}
              />
            </button>
          </div>
        </div>

        {/* Delete / Save row */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => setShowDeleteModal(true)}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
          >
            <Trash2 size={16} strokeWidth={1.7} />
            Delete Account
          </button>
          <button className="bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-white text-sm font-semibold px-7 py-2.5 rounded-xl transition-colors">
            Save Profile
          </button>
        </div>

        {/* Delete Account Modal */}
        <DeleteAccount
          open={showDeleteModal}
          onConfirm={() => {
            // TODO: Implement delete account functionality
            console.log("Delete account confirmed");
            setShowDeleteModal(false);
          }}
          onBack={() => setShowDeleteModal(false)}
        />
      </div>
    </section>
  );
}


