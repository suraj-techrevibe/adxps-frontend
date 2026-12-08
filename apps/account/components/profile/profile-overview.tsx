"use client";

import Image from "next/image";
import { format } from "date-fns";
import React, { useState } from "react";
import { toast } from "@workspace/ui/components/sonner";
import { Pencil, Trash2, Check, ChevronsUpDown, MapPin, Shield, Settings, User } from "lucide-react";
import { Spinner } from "@workspace/ui/components/spinner";
import { DeleteAccount } from "@/components/modals/DeleteAccount";
import { PhoneInput } from "@workspace/ui/components/phone-input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/ui/components/select";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { Badge } from "@workspace/ui/components/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@workspace/ui/components/popover";
import { Command, CommandGroup, CommandItem, CommandList } from "@workspace/ui/components/command";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { cn } from "@workspace/ui/lib/utils";
import { useGetProfileQuery, useUpdateProfileMutation, useUploadAvatarMutation, useDeleteAvatarMutation, useChangePasswordMutation } from "@/store/api/user-api";
import { AgentClients } from "@/components/profile/agent-clients";
import Address from "@/components/my-address/Address";
import { isValidPassword } from "@workspace/types/password";

const SERVICE_OPTIONS = [
  "Travel & Bookings",
  "Education & Visa",
  "Taxation & Finance",
  "Remittance",
  "Events",
  "IT Solutions",
];

const LANGUAGE_OPTIONS = ["English", "Nepali", "Hindi", "Other"];

const COMM_PREF_OPTIONS = ["Email", "SMS", "Whatsapp", "Other"];

function Field({ label, value, onChange, placeholder, type = "text", children }: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-gray-700">{label}</label>
      {children ?? (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full h-10 border border-gray-200 rounded-lg px-3 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100/50 transition"
        />
      )}
    </div>
  );
}

function MultiSelect({ options, value, onChange, placeholder }: {
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);

  const toggle = (option: string) => {
    onChange(value.includes(option) ? value.filter((v) => v !== option) : [...value, option]);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button className="w-full h-10 flex items-center justify-between border border-gray-200 rounded-lg px-3 text-sm text-gray-900 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100/50 transition">
          {value.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {value.map((v) => (
                <Badge key={v} variant="secondary" className="text-xs font-normal">
                  {v}
                </Badge>
              ))}
            </div>
          ) : (
            <span className="text-gray-400 text-xs">{placeholder}</span>
          )}
          <ChevronsUpDown size={14} className="text-gray-400 shrink-0" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-0" align="start">
        <Command>
          <CommandList>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem key={option} onSelect={() => toggle(option)} className="cursor-pointer">
                  <div
                    className={cn(
                      "w-4 h-4 border rounded mr-2 flex items-center justify-center shrink-0",
                      value.includes(option) ? "bg-amber-400 border-amber-400" : "border-gray-300"
                    )}
                  >
                    {value.includes(option) && <Check size={12} className="text-white" />}
                  </div>
                  {option}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export function ProfileOverview() {
  const { data: profile } = useGetProfileQuery();
  const [name, setName] = useState(profile?.name ?? "");
  const [phone, setPhone] = useState(profile?.phone ?? "");
  const [email, setEmail] = useState(profile?.email ?? "");
  const [photo, setPhoto] = useState<string | null>(profile?.avatar ?? null);
  const [isUploading, setIsUploading] = useState(false);

  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [language, setLanguage] = useState(profile?.language ?? "English");
  const [occupation, setOccupation] = useState(profile?.occupation ?? "");
  const [servicesInterested, setServicesInterested] = useState(profile?.servicesInterested ?? []);
  const [emergencyName, setEmergencyName] = useState(profile?.emergencyContact?.name ?? "");
  const [emergencyPhone, setEmergencyPhone] = useState(profile?.emergencyContact?.phone ?? "");
  const [emergencyRelation, setEmergencyRelation] = useState(profile?.emergencyContact?.relation ?? "");
  const [commPref, setCommPref] = useState(profile?.communicationPreference ?? ["Email"]);
  const [additionalInfo, setAdditionalInfo] = useState(profile?.additionalInfo ?? "");

  const [updateProfile, { isLoading: isUpdatingProfile }] = useUpdateProfileMutation();
  const [uploadAvatar, { isLoading: isUploadingAvatar }] = useUploadAvatarMutation();
  const [deleteAvatar, { isLoading: isDeletingAvatar }] = useDeleteAvatarMutation();
  const [changePassword, { isLoading: isChangingPassword }] = useChangePasswordMutation();

  React.useEffect(() => {
    if (profile?.avatar) setPhoto(profile.avatar);
    else if (profile && !profile.avatar) setPhoto(null);
  }, [profile]);

  React.useEffect(() => {
    if (profile) {
      setName(profile.name ?? "");
      setPhone(profile.phone ?? "");
      setEmail(profile.email ?? "");
      setLanguage(profile.language ?? "English");
      setOccupation(profile.occupation ?? "");
      setServicesInterested(profile.servicesInterested ?? []);
      setEmergencyName(profile.emergencyContact?.name ?? "");
      setEmergencyPhone(profile.emergencyContact?.phone ?? "");
      setEmergencyRelation(profile.emergencyContact?.relation ?? "");
      setCommPref(profile.communicationPreference ?? ["Email"]);
      setAdditionalInfo(profile.additionalInfo ?? "");
    }
  }, [profile]);

  const handleUploadAvatar = async (file: File) => {
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("avatar", file);
      const result = await uploadAvatar(formData).unwrap();
      if (result.avatar) {
        setPhoto(result.avatar);
        toast.success("Avatar uploaded successfully");
      }
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "data" in error &&
        typeof (error as { data?: { message?: unknown } }).data?.message === "string"
          ? (error as { data: { message: string } }).data.message
          : undefined;
      toast.error(message || "Failed to upload avatar");
      setPhoto(URL.createObjectURL(file));
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteAvatar = async () => {
    if (photo && photo.startsWith("blob:")) {
      setPhoto(null);
      return;
    }
    try {
      await deleteAvatar().unwrap();
      setPhoto(null);
      toast.success("Avatar removed");
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "data" in error &&
        typeof (error as { data?: { message?: unknown } }).data?.message === "string"
          ? (error as { data: { message: string } }).data.message
          : undefined;
      toast.error(message || "Failed to delete avatar");
    }
  };

  const handleSaveAccount = async () => {
    try {
      await updateProfile({ name, email, phone, language, occupation }).unwrap();
      toast.success("Account details saved");
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "data" in error &&
        typeof (error as { data?: { message?: unknown } }).data?.message === "string"
          ? (error as { data: { message: string } }).data.message
          : undefined;
      toast.error(message || "Failed to save");
    }
  };

  const handleSavePreferences = async () => {
    try {
      await updateProfile({
        servicesInterested,
        emergencyContact: { name: emergencyName, phone: emergencyPhone, relation: emergencyRelation },
        communicationPreference: commPref,
        additionalInfo,
      }).unwrap();
      toast.success("Preferences saved");
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "data" in error &&
        typeof (error as { data?: { message?: unknown } }).data?.message === "string"
          ? (error as { data: { message: string } }).data.message
          : undefined;
      toast.error(message || "Failed to save");
    }
  };

  const handleChangePassword = async () => {
    if (!currentPw || !newPw) {
      toast.error("Fill in both password fields");
      return;
    }
    if (!isValidPassword(newPw)) {
      toast.error("Password must be 8–20 characters and include uppercase, lowercase, a number, and a special character");
      return;
    }
    try {
      await changePassword({ currentPassword: currentPw, newPassword: newPw }).unwrap();
      toast.success("Password changed");
      setCurrentPw("");
      setNewPw("");
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "data" in error &&
        typeof (error as { data?: { message?: unknown } }).data?.message === "string"
          ? (error as { data: { message: string } }).data.message
          : undefined;
      toast.error(message || "Failed to change password");
    }
  };

  const toggleCommPref = (option: string) => {
    setCommPref((prev) =>
      prev.includes(option) ? prev.filter((v) => v !== option) : [...prev, option]
    );
  };

  return (
    <section className="w-full max-w-4xl mx-auto space-y-8 min-h-screen">
      {/* Profile Header */}
      <div className="flex items-center gap-5 max-sm:flex-col max-sm:text-center">
        <div className="relative group shrink-0">
          <div className="w-20 h-20 rounded-full border-2 border-gray-100 overflow-hidden bg-gray-50">
            {photo ? (
              <Image src={photo} alt="" width={80} height={80} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300">
                <User size={32} strokeWidth={1.5} />
              </div>
            )}
          </div>
          <label
            htmlFor="photo-upload-header"
            className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity"
          >
            <Pencil size={16} className="text-white" />
          </label>
          {(isUploading || isUploadingAvatar || isDeletingAvatar) && (
            <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50">
              <Spinner className="size-5 text-white" />
            </div>
          )}
        </div>
        <div className="min-w-0">
          <h1 className="text-xl font-bold text-gray-900 truncate">{profile?.name || "User"}</h1>
          <p className="text-sm text-gray-500 truncate">{profile?.email}</p>
          {profile?.createdAt && (
            <p className="text-xs text-gray-400 mt-0.5">Joined {format(profile.createdAt, "MMM yyyy")}</p>
          )}
        </div>
        <input
          id="photo-upload-header"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (file) {
              if (photo) await handleDeleteAvatar();
              await handleUploadAvatar(file);
            }
          }}
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="account">
        <TabsList className="w-full bg-transparent gap-1 p-0 flex-wrap h-auto items-start max-sm:mb-3">
          <TabsTrigger value="account" className="flex-1 min-w-[120px] h-10 text-sm gap-2 data-[state=active]:bg-amber-50 data-[state=active]:text-amber-700 data-[state=active]:shadow-none rounded-lg border border-transparent data-[state=active]:border-amber-200">
            <User size={16} />
            Account
          </TabsTrigger>
          <TabsTrigger value="address" className="flex-1 min-w-[120px] h-10 text-sm gap-2 data-[state=active]:bg-amber-50 data-[state=active]:text-amber-700 data-[state=active]:shadow-none rounded-lg border border-transparent data-[state=active]:border-amber-200">
            <MapPin size={16} />
            Address
          </TabsTrigger>
          <TabsTrigger value="preferences" className="flex-1 min-w-[120px] h-10 text-sm gap-2 data-[state=active]:bg-amber-50 data-[state=active]:text-amber-700 data-[state=active]:shadow-none rounded-lg border border-transparent data-[state=active]:border-amber-200">
            <Settings size={16} />
            Preferences
          </TabsTrigger>
          <TabsTrigger value="security" className="flex-1 min-w-[120px] h-10 text-sm gap-2 data-[state=active]:bg-amber-50 data-[state=active]:text-amber-700 data-[state=active]:shadow-none rounded-lg border border-transparent data-[state=active]:border-amber-200">
            <Shield size={16} />
            Security
          </TabsTrigger>
        </TabsList>

        {/* ===== ACCOUNT TAB ===== */}
        <TabsContent value="account" className="pt-6 max-sm:px-2">
          <div className="space-y-6 max-sm:space-y-4">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Personal Information</h2>
              <p className="text-sm text-gray-500 mt-0.5">Update your personal details</p>
            </div>

            <div className="h-px bg-gray-100" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Full Name" value={name} onChange={setName} placeholder="Your name" />
              <Field label="Email Address" value={email} onChange={setEmail} placeholder="email@example.com" type="email" />
              <Field label="Phone Number" value={phone} onChange={setPhone} placeholder="+61 400 000 000">
                <PhoneInput
                  value={phone}
                  onChange={setPhone}
                  placeholder="Enter phone number"
                  defaultCountry="AU"
                />
              </Field>
              <Field label="Language Preference" value={language} onChange={setLanguage}>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-full h-10 border border-gray-200 rounded-lg px-3 text-sm text-gray-900">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {LANGUAGE_OPTIONS.map((lang) => (
                      <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Occupation" value={occupation} onChange={setOccupation} placeholder="e.g. Software Engineer" />
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={handleSaveAccount}
                disabled={isUpdatingProfile}
                className="h-9 px-5 bg-amber-400 hover:bg-amber-500 text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isUpdatingProfile ? <Spinner className="size-4" /> : null}
                Save Changes
              </button>
            </div>
          </div>
        </TabsContent>

        {/* ===== ADDRESS TAB ===== */}
        <TabsContent value="address" className="pt-6 max-sm:px-2">
          <div className="[&_section]:min-h-0 [&_section]:!p-0 [&_.min-h-screen]:!min-h-0">
            <Address />
          </div>
        </TabsContent>

        {/* ===== PREFERENCES TAB ===== */}
        <TabsContent value="preferences" className="pt-6 max-sm:px-2">
          <div className="space-y-6 max-sm:space-y-4">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Preferences</h2>
              <p className="text-sm text-gray-500 mt-0.5">Customize your experience</p>
            </div>

            <div className="h-px bg-gray-100" />

            {/* Services */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Services Interested</h3>
              <p className="text-xs text-gray-500 mb-3">Select the services you&apos;re interested in</p>
              <MultiSelect
                options={SERVICE_OPTIONS}
                value={servicesInterested}
                onChange={setServicesInterested}
                placeholder="Select..."
              />
            </div>

            <div className="h-px bg-gray-100" />

            {/* Emergency Contact */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Emergency Contact</h3>
              <p className="text-xs text-gray-500 mb-3">Optional — someone we can reach out to if needed</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Field label="Full Name" value={emergencyName} onChange={setEmergencyName} placeholder="Full name" />
                <Field label="Phone Number" value={emergencyPhone} onChange={setEmergencyPhone} placeholder="Phone number" />
                <Field label="Relation" value={emergencyRelation} onChange={setEmergencyRelation} placeholder="e.g. Spouse, Parent" />
              </div>
            </div>

            <div className="h-px bg-gray-100" />

            {/* Communication Preference */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Communication Preference</h3>
              <p className="text-xs text-gray-500 mb-3">How would you like to hear from us?</p>
              <div className="flex flex-wrap gap-6">
                {COMM_PREF_OPTIONS.map((option) => (
                  <label key={option} className="flex items-center gap-2.5 cursor-pointer">
                    <Checkbox
                      checked={commPref.includes(option)}
                      onCheckedChange={() => toggleCommPref(option)}
                      className="data-[state=checked]:bg-amber-400 data-[state=checked]:border-amber-400 rounded"
                    />
                    <span className="text-sm text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="h-px bg-gray-100" />

            {/* Additional Info */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Additional Information</h3>
              <p className="text-xs text-gray-500 mb-3">Optional — anything else you&apos;d like us to know</p>
              <textarea
                value={additionalInfo}
                onChange={(e) => setAdditionalInfo(e.target.value)}
                placeholder="Tell us anything else..."
                rows={4}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100/50 transition resize-none"
              />
              <p className="text-xs text-gray-400 mt-2">
                This helps us understand and serve you better. You can update this anytime.
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={handleSavePreferences}
                disabled={isUpdatingProfile}
                className="h-9 px-5 bg-amber-400 hover:bg-amber-500 text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isUpdatingProfile ? <Spinner className="size-4" /> : null}
                Save Preferences
              </button>
            </div>
          </div>
        </TabsContent>

        {/* ===== SECURITY TAB ===== */}
        <TabsContent value="security" className="pt-6 max-sm:px-2">
          <div className="space-y-6">
            {/* Password */}
            <div className="space-y-5">
              <div>
                <h2 className="text-base font-semibold text-gray-900">Password</h2>
                <p className="text-sm text-gray-500 mt-0.5">Change your account password</p>
              </div>
              <div className="h-px bg-gray-100" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Current Password" value={currentPw} onChange={setCurrentPw} placeholder="Enter current password" type="password">
                  <div className="relative">
                    <input
                      type="password"
                      value={currentPw}
                      onChange={(e) => setCurrentPw(e.target.value)}
                      placeholder="Current password"
                      className="w-full h-10 border border-gray-200 rounded-lg px-3 pr-10 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100/50 transition"
                    />
                  </div>
                </Field>
                <Field label="New Password" value={newPw} onChange={setNewPw} placeholder="Enter new password" type="password">
                  <div className="relative">
                    <input
                      type="password"
                      value={newPw}
                      onChange={(e) => setNewPw(e.target.value)}
                      placeholder="New password (min 8 chars)"
                      className="w-full h-10 border border-gray-200 rounded-lg px-3 pr-10 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100/50 transition"
                    />
                  </div>
                </Field>
              </div>
              {/* Strength bar */}
              {newPw && (
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs text-gray-500">Password strength</span>
                    <span className="text-xs font-semibold" style={{ color: newPw.length < 5 ? "#ef4444" : newPw.length < 8 ? "#f59e0b" : newPw.length < 12 ? "#3b82f6" : "#22c55e" }}>
                      {newPw.length < 5 ? "Weak" : newPw.length < 8 ? "Fair" : newPw.length < 12 ? "Good" : "Strong"}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${newPw.length < 5 ? 25 : newPw.length < 8 ? 50 : newPw.length < 12 ? 75 : 100}%`,
                        background: newPw.length < 5 ? "#ef4444" : newPw.length < 8 ? "#f59e0b" : newPw.length < 12 ? "#3b82f6" : "#22c55e"
                      }}
                    />
                  </div>
                </div>
              )}
              <div className="flex justify-end">
                <button
                  onClick={handleChangePassword}
                  disabled={isChangingPassword}
                  className="h-9 px-5 bg-amber-400 hover:bg-amber-500 text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isChangingPassword ? <Spinner className="size-4" /> : null}
                  Change Password
                </button>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center">
                  <Trash2 size={15} className="text-red-500" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-gray-900">Delete Account</h2>
                  <p className="text-sm text-gray-500">Permanently delete your account and all associated data</p>
                </div>
              </div>
              <div className="h-px bg-red-100" />
              <button
                onClick={() => setShowDeleteModal(true)}
                className="h-9 px-5 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                Delete Account
              </button>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {profile?.isAgent ? <AgentClients /> : null}

      <DeleteAccount
        open={showDeleteModal}
        onConfirm={() => {
          setShowDeleteModal(false);
        }}
        onBack={() => setShowDeleteModal(false)}
      />
    </section>
  );
}
