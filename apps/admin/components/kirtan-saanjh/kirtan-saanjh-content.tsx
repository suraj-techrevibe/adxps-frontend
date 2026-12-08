"use client";

import React, { useState, useCallback, useRef } from "react";
import Image from "next/image";
import { SaveIcon, CloudAlertIcon, PlusIcon, Trash2Icon, UploadIcon } from "lucide-react";
import { toast } from "@workspace/ui/components/sonner";
import { Card, CardContent, CardTitle } from "@workspace/ui/components/card";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import { Spinner } from "@workspace/ui/components/spinner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { KirtanSaanjhContentSectionEnum } from "@workspace/types/kirtan-saanjh";
import {
  useGetKirtanSaanjhSectionContentQuery,
  useUpdateKirtanSaanjhSectionContentMutation,
} from "@/store/api/kirtan-saanjh-api";
import { useUploadAssetMutation } from "@/store/api/asset-api";

function ImageField({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  const [uploadAsset, { isLoading }] = useUploadAssetMutation();
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const formData = new FormData();
      formData.append("file", file);
      const result = await uploadAsset(formData).unwrap();
      onChange(result.url);
      toast.success("Image uploaded");
    } catch {
      toast.error("Failed to upload image");
    }
  }

  return (
    <div className="flex gap-2 items-start">
      <div className="flex-1">
        <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      </div>
      <input ref={fileRef} type="file" accept="image/png,image/jpg,image/jpeg" className="hidden" onChange={handleUpload} />
      <Button variant="outline" size="sm" disabled={isLoading} onClick={() => fileRef.current?.click()} type="button">
        <UploadIcon className="size-3.5 mr-1" />
        {isLoading ? "..." : "Upload"}
      </Button>
      {value && (
        <div className="size-10 rounded overflow-hidden border shrink-0 relative">
          <Image
            src={value}
            alt=""
            fill
            className="object-cover"
            sizes="40px"
          />
        </div>
      )}
    </div>
  );
}

type SectionData = Record<string, unknown>;

function upd<T>(items: T[], i: number, patch: Partial<T>): T[] {
  return items.map((item, idx) => idx === i ? { ...item, ...patch } : item);
}

type PillarItem = { icon: string; label: string };
function PillarEditor({ value, onChange }: { value: PillarItem[]; onChange: (v: PillarItem[]) => void }) {
  const items = value.length ? value : [{ icon: "", label: "" }];
  return (
    <div className="space-y-2">
      {items.map((p, i) => (
        <div key={i} className="flex gap-2 items-start">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-0.5">Icon URL</p>
            <ImageField value={p.icon} onChange={(v) => onChange(upd(items, i, { icon: v }) as PillarItem[])} placeholder="/kirtan-saanjh/icons/lotus.png" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-0.5">Label</p>
            <Input value={p.label} onChange={(e) => onChange(upd(items, i, { label: e.target.value }) as PillarItem[])} placeholder="DEVOTION" />
          </div>
          <Button variant="ghost" size="sm" className="mt-5" onClick={() => onChange(items.filter((_, idx) => idx !== i))}><Trash2Icon className="size-3" /></Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange([...items, { icon: "", label: "" }] as PillarItem[])}><PlusIcon className="size-3 mr-1" />Add Pillar</Button>
    </div>
  );
}

type CtaButton = { label: string; href: string; variant?: string };
function CtaButtonEditor({ value, onChange }: { value: CtaButton[]; onChange: (v: CtaButton[]) => void }) {
  const items = value.length ? value : [{ label: "", href: "", variant: "primary" }];
  return (
    <div className="space-y-2">
      {items.map((b, i) => (
        <div key={i} className="flex gap-2 items-start">
          <Input className="flex-1" value={b.label} onChange={(e) => onChange(upd(items, i, { label: e.target.value }) as CtaButton[])} placeholder="Button label" />
          <Input className="flex-1" value={b.href} onChange={(e) => onChange(upd(items, i, { href: e.target.value }) as CtaButton[])} placeholder="/path or https://..." />
          <Button variant="ghost" size="sm" onClick={() => onChange(items.filter((_, idx) => idx !== i))}><Trash2Icon className="size-3" /></Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange([...items, { label: "", href: "", variant: "primary" }] as CtaButton[])}><PlusIcon className="size-3 mr-1" />Add Button</Button>
    </div>
  );
}

type SocialLink = { name: string; url: string };
function SocialLinkEditor({ value, onChange }: { value: SocialLink[]; onChange: (v: SocialLink[]) => void }) {
  const items = value.length ? value : [{ name: "", url: "" }];
  return (
    <div className="space-y-2">
      {items.map((s, i) => (
        <div key={i} className="flex gap-2 items-start">
          <Input className="flex-1" value={s.name} onChange={(e) => onChange(upd(items, i, { name: e.target.value }) as SocialLink[])} placeholder="Instagram" />
          <Input className="flex-1" value={s.url} onChange={(e) => onChange(upd(items, i, { url: e.target.value }) as SocialLink[])} placeholder="https://instagram.com/..." />
          <Button variant="ghost" size="sm" onClick={() => onChange(items.filter((_, idx) => idx !== i))}><Trash2Icon className="size-3" /></Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange([...items, { name: "", url: "" }] as SocialLink[])}><PlusIcon className="size-3 mr-1" />Add Link</Button>
    </div>
  );
}

type InvolvementCard = { serial: string; heading: string; body: string; ctaLabel: string; ctaHref: string; topOffset?: string };
function InvolvementCardEditor({ value, onChange }: { value: InvolvementCard[]; onChange: (v: InvolvementCard[]) => void }) {
  const items = value.length ? value : [{ serial: "", heading: "", body: "", ctaLabel: "", ctaHref: "", topOffset: "" }];
  return (
    <div className="space-y-4">
      {items.map((c, i) => (
        <Card key={i}>
          <CardContent className="pt-4 grid grid-cols-2 gap-3">
            <Input value={c.serial} onChange={(e) => onChange(upd(items, i, { serial: e.target.value }) as InvolvementCard[])} placeholder="Serial (e.g. 01)" />
            <Input value={c.topOffset || ""} onChange={(e) => onChange(upd(items, i, { topOffset: e.target.value }) as InvolvementCard[])} placeholder="Top offset (e.g. 6px)" />
            <div className="col-span-2"><Input value={c.heading} onChange={(e) => onChange(upd(items, i, { heading: e.target.value }) as InvolvementCard[])} placeholder="Card heading" /></div>
            <div className="col-span-2"><Textarea value={c.body} onChange={(e) => onChange(upd(items, i, { body: e.target.value }) as InvolvementCard[])} placeholder="Card body text" rows={2} /></div>
            <Input value={c.ctaLabel} onChange={(e) => onChange(upd(items, i, { ctaLabel: e.target.value }) as InvolvementCard[])} placeholder="CTA label" />
            <Input value={c.ctaHref} onChange={(e) => onChange(upd(items, i, { ctaHref: e.target.value }) as InvolvementCard[])} placeholder="CTA href" />
            <div className="col-span-2 flex justify-end"><Button variant="ghost" size="sm" onClick={() => onChange(items.filter((_, idx) => idx !== i))}><Trash2Icon className="size-3 mr-1" />Remove</Button></div>
          </CardContent>
        </Card>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange([...items, { serial: "", heading: "", body: "", ctaLabel: "", ctaHref: "", topOffset: "" }] as InvolvementCard[])}><PlusIcon className="size-3 mr-1" />Add Card</Button>
    </div>
  );
}

type SponsorItem = { src: string; label: string };
function SponsorEditor({ value, onChange }: { value: SponsorItem[]; onChange: (v: SponsorItem[]) => void }) {
  const items = value.length ? value : [{ src: "", label: "" }];
  return (
    <div className="space-y-2">
      {items.map((s, i) => (
        <div key={i} className="flex gap-2 items-start">
          <ImageField value={s.src} onChange={(v) => onChange(upd(items, i, { src: v }) as SponsorItem[])} placeholder="Image URL" />
          <Input className="flex-1" value={s.label} onChange={(e) => onChange(upd(items, i, { label: e.target.value }) as SponsorItem[])} placeholder="GOLD SPONSOR" />
          <Button variant="ghost" size="sm" onClick={() => onChange(items.filter((_, idx) => idx !== i))}><Trash2Icon className="size-3" /></Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange([...items, { src: "", label: "" }] as SponsorItem[])}><PlusIcon className="size-3 mr-1" />Add Sponsor</Button>
    </div>
  );
}

type NavLink = { title: string; href: string };
function NavLinkEditor({ value, onChange }: { value: NavLink[]; onChange: (v: NavLink[]) => void }) {
  const items = value.length ? value : [{ title: "", href: "" }];
  return (
    <div className="space-y-2">
      {items.map((l, i) => (
        <div key={i} className="flex gap-2 items-start">
          <Input className="flex-1" value={l.title} onChange={(e) => onChange(upd(items, i, { title: e.target.value }) as NavLink[])} placeholder="Home" />
          <Input className="flex-1" value={l.href} onChange={(e) => onChange(upd(items, i, { href: e.target.value }) as NavLink[])} placeholder="/" />
          <Button variant="ghost" size="sm" onClick={() => onChange(items.filter((_, idx) => idx !== i))}><Trash2Icon className="size-3" /></Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange([...items, { title: "", href: "" }] as NavLink[])}><PlusIcon className="size-3 mr-1" />Add Link</Button>
    </div>
  );
}

type EventInfoItem = { label: string; value: string };
function EventInfoItemEditor({ value, onChange }: { value: EventInfoItem[]; onChange: (v: EventInfoItem[]) => void }) {
  const items = value.length ? value : [{ label: "", value: "" }];
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="flex gap-2 items-start">
          <Input className="flex-1" value={item.label} onChange={(e) => onChange(upd(items, i, { label: e.target.value }) as EventInfoItem[])} placeholder="Date" />
          <Input className="flex-1" value={item.value} onChange={(e) => onChange(upd(items, i, { value: e.target.value }) as EventInfoItem[])} placeholder="24 July 2026" />
          <Button variant="ghost" size="sm" onClick={() => onChange(items.filter((_, idx) => idx !== i))}><Trash2Icon className="size-3" /></Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange([...items, { label: "", value: "" }] as EventInfoItem[])}><PlusIcon className="size-3 mr-1" />Add Item</Button>
    </div>
  );
}

type BenefitItem = { icon: string; text: string };
function BenefitEditor({ value, onChange }: { value: BenefitItem[]; onChange: (v: BenefitItem[]) => void }) {
  const items = value.length ? value : [{ icon: "", text: "" }];
  return (
    <div className="space-y-2">
      {items.map((b, i) => (
        <div key={i} className="flex gap-2 items-start">
          <Input className="w-32" value={b.icon} onChange={(e) => onChange(upd(items, i, { icon: e.target.value }) as BenefitItem[])} placeholder="Icon name" />
          <Input className="flex-1" value={b.text} onChange={(e) => onChange(upd(items, i, { text: e.target.value }) as BenefitItem[])} placeholder="Benefit text" />
          <Button variant="ghost" size="sm" onClick={() => onChange(items.filter((_, idx) => idx !== i))}><Trash2Icon className="size-3" /></Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange([...items, { icon: "", text: "" }] as BenefitItem[])}><PlusIcon className="size-3 mr-1" />Add Benefit</Button>
    </div>
  );
}

function ListEditor({ value, onChange, placeholder }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
  const items = value.length ? value : [""];
  return (
    <div className="space-y-1.5">
      {items.map((item, i) => (
        <div key={i} className="flex gap-2 items-start">
          <Input className="flex-1" value={item} onChange={(e) => { const next = [...items]; next[i] = e.target.value; onChange(next); }} placeholder={placeholder || "Item"} />
          <Button variant="ghost" size="sm" onClick={() => onChange(items.filter((_, idx) => idx !== i))}><Trash2Icon className="size-3" /></Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange([...items, ""])}><PlusIcon className="size-3 mr-1" />Add Item</Button>
    </div>
  );
}

function NumberListEditor({ value, onChange }: { value: number[]; onChange: (v: number[]) => void }) {
  const items = value.length ? value : [0];
  return (
    <div className="space-y-1.5">
      {items.map((item, i) => (
        <div key={i} className="flex gap-2 items-start">
          <Input className="w-32" type="number" value={item} onChange={(e) => { const next = [...items]; next[i] = Number(e.target.value); onChange(next); }} />
          <Button variant="ghost" size="sm" onClick={() => onChange(items.filter((_, idx) => idx !== i))}><Trash2Icon className="size-3" /></Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange([...items, 0])}><PlusIcon className="size-3 mr-1" />Add Amount</Button>
    </div>
  );
}

function SectionField({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-medium">{label}</p>
      {description && <p className="text-xs text-muted-foreground">{description}</p>}
      {children}
    </div>
  );
}

interface SectionConfig {
  key: KirtanSaanjhContentSectionEnum;
  title: string;
  fields: (data: SectionData, setData: (d: SectionData) => void) => React.ReactNode;
}

const SECTIONS: SectionConfig[] = [
  {
    key: KirtanSaanjhContentSectionEnum.HERO,
    title: "Hero Section",
    fields: (d, set) => (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SectionField label="Welcome Text"><Input value={String(d.welcomeText || "")} onChange={(e) => set({ ...d, welcomeText: e.target.value })} placeholder="Welcome to" /></SectionField>
        <SectionField label="Title"><Input value={String(d.title || "")} onChange={(e) => set({ ...d, title: e.target.value })} placeholder="Kirtan Saanjh" /></SectionField>
        <SectionField label="Subtitle"><Input value={String(d.subtitle || "")} onChange={(e) => set({ ...d, subtitle: e.target.value })} placeholder="Where Music Becomes Meditation" /></SectionField>
        <SectionField label="Background Image"><ImageField value={String(d.backgroundImage || "")} onChange={(v) => set({ ...d, backgroundImage: v })} placeholder="/kirtan-saanjh/hero.jpg" /></SectionField>
        <SectionField label="Instruments Image"><ImageField value={String(d.instrumentsImage || "")} onChange={(v) => set({ ...d, instrumentsImage: v })} placeholder="/kirtan-saanjh/instruments.png" /></SectionField>
        <div className="sm:col-span-2">
          <SectionField label="Description"><Textarea value={String(d.description || "")} onChange={(e) => set({ ...d, description: e.target.value })} rows={3} placeholder="A soulful gathering..." /></SectionField>
        </div>
        <div className="sm:col-span-2">
          <SectionField label="Pillars"><PillarEditor value={(d.pillars || []) as Parameters<typeof PillarEditor>[0]["value"]} onChange={(v) => set({ ...d, pillars: v })} /></SectionField>
        </div>
        <div className="sm:col-span-2">
          <SectionField label="CTA Buttons"><CtaButtonEditor value={(d.ctaButtons || []) as Parameters<typeof CtaButtonEditor>[0]["value"]} onChange={(v) => set({ ...d, ctaButtons: v })} /></SectionField>
        </div>
      </div>
    ),
  },
  {
    key: KirtanSaanjhContentSectionEnum.EVENT_INFO_BAR,
    title: "Event Info Bar",
    fields: (d, set) => (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SectionField label="Badge Text"><Input value={String(d.badgeText || "")} onChange={(e) => set({ ...d, badgeText: e.target.value })} placeholder="Upcoming Saanjh" /></SectionField>
        <SectionField label="Badge Subtext"><Input value={String(d.badgeSubText || "")} onChange={(e) => set({ ...d, badgeSubText: e.target.value })} placeholder="Joining this program" /></SectionField>
        <div className="sm:col-span-2">
          <SectionField label="Info Items"><EventInfoItemEditor value={(d.items || []) as Parameters<typeof EventInfoItemEditor>[0]["value"]} onChange={(v) => set({ ...d, items: v })} /></SectionField>
        </div>
      </div>
    ),
  },
  {
    key: KirtanSaanjhContentSectionEnum.WHY,
    title: "Why / Mission Section",
    fields: (d, set) => (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SectionField label="Why Label"><Input value={String(d.whyLabel || "")} onChange={(e) => set({ ...d, whyLabel: e.target.value })} placeholder="Our Why" /></SectionField>
        <SectionField label="Why Heading"><Input value={String(d.whyHeading || "")} onChange={(e) => set({ ...d, whyHeading: e.target.value })} placeholder="A Moment of Stillness..." /></SectionField>
        <div className="sm:col-span-2"><SectionField label="Why Description"><Textarea value={String(d.whyDescription || "")} onChange={(e) => set({ ...d, whyDescription: e.target.value })} rows={3} /></SectionField></div>
        <div className="sm:col-span-2"><SectionField label="Why Bullets"><ListEditor value={(d.whyBullets || []) as string[]} onChange={(v) => set({ ...d, whyBullets: v })} placeholder="A place to slow down." /></SectionField></div>
        <SectionField label="Mission Label"><Input value={String(d.missionLabel || "")} onChange={(e) => set({ ...d, missionLabel: e.target.value })} placeholder="Our Mission" /></SectionField>
        <SectionField label="Mission Heading"><Input value={String(d.missionHeading || "")} onChange={(e) => set({ ...d, missionHeading: e.target.value })} placeholder="Peace, Connection & Self-Realisation" /></SectionField>
        <div className="sm:col-span-2"><SectionField label="Mission Description"><Textarea value={String(d.missionDescription || "")} onChange={(e) => set({ ...d, missionDescription: e.target.value })} rows={3} /></SectionField></div>
        <div className="sm:col-span-2"><SectionField label="Mission List Items"><ListEditor value={(d.missionListItems || []) as string[]} onChange={(v) => set({ ...d, missionListItems: v })} placeholder="Music" /></SectionField></div>
        <SectionField label="Background Image"><ImageField value={String(d.backgroundImage || "")} onChange={(v) => set({ ...d, backgroundImage: v })} placeholder="/kirtan-saanjh/why.jpg" /></SectionField>
        <SectionField label="Diya Image"><ImageField value={String(d.diyaImage || "")} onChange={(v) => set({ ...d, diyaImage: v })} placeholder="/kirtan-saanjh/diya.png" /></SectionField>
      </div>
    ),
  },
  {
    key: KirtanSaanjhContentSectionEnum.GET_INVOLVED,
    title: "Get Involved Section",
    fields: (d, set) => (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SectionField label="Label"><Input value={String(d.label || "")} onChange={(e) => set({ ...d, label: e.target.value })} placeholder="Get Involved" /></SectionField>
        <SectionField label="Background Image"><ImageField value={String(d.backgroundImage || "")} onChange={(v) => set({ ...d, backgroundImage: v })} placeholder="/kirtan-saanjh/involved.jpg" /></SectionField>
        <div className="sm:col-span-2"><SectionField label="Heading"><Input value={String(d.heading || "")} onChange={(e) => set({ ...d, heading: e.target.value })} placeholder="Three ways to be part of this." /></SectionField></div>
        <div className="sm:col-span-2"><SectionField label="Subtitle"><Textarea value={String(d.subtitle || "")} onChange={(e) => set({ ...d, subtitle: e.target.value })} rows={2} /></SectionField></div>
        <div className="sm:col-span-2"><SectionField label="Social Links"><SocialLinkEditor value={(d.socialLinks || []) as Parameters<typeof SocialLinkEditor>[0]["value"]} onChange={(v) => set({ ...d, socialLinks: v })} /></SectionField></div>
        <div className="sm:col-span-2"><SectionField label="Cards"><InvolvementCardEditor value={(d.cards || []) as Parameters<typeof InvolvementCardEditor>[0]["value"]} onChange={(v) => set({ ...d, cards: v })} /></SectionField></div>
        <div className="sm:col-span-2">
          <SectionField label="Connector Images">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <ImageField value={String((d.connectorImages as { left?: string } | undefined)?.left || "")} onChange={(v) => set({ ...d, connectorImages: { ...((d.connectorImages as Record<string, unknown> | undefined) || {}), left: v } })} placeholder="Left connector" />
              <ImageField value={String((d.connectorImages as { center?: string } | undefined)?.center || "")} onChange={(v) => set({ ...d, connectorImages: { ...((d.connectorImages as Record<string, unknown> | undefined) || {}), center: v } })} placeholder="Center connector" />
              <ImageField value={String((d.connectorImages as { right?: string } | undefined)?.right || "")} onChange={(v) => set({ ...d, connectorImages: { ...((d.connectorImages as Record<string, unknown> | undefined) || {}), right: v } })} placeholder="Right connector" />
            </div>
          </SectionField>
        </div>
      </div>
    ),
  },
  {
    key: KirtanSaanjhContentSectionEnum.VOLUNTEER,
    title: "Volunteer Section",
    fields: (d, set) => (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SectionField label="Side Heading"><Input value={String(d.sideHeading || "")} onChange={(e) => set({ ...d, sideHeading: e.target.value })} placeholder="Why Volunteer?" /></SectionField>
        <SectionField label="Side Title"><Input value={String(d.sideTitle || "")} onChange={(e) => set({ ...d, sideTitle: e.target.value })} placeholder="Your time creates community." /></SectionField>
        <div className="sm:col-span-2"><SectionField label="Benefits"><BenefitEditor value={(d.benefits || []) as Parameters<typeof BenefitEditor>[0]["value"]} onChange={(v) => set({ ...d, benefits: v })} /></SectionField></div>
        <SectionField label="Form Label"><Input value={String(d.formLabel || "")} onChange={(e) => set({ ...d, formLabel: e.target.value })} placeholder="Volunteer With Us" /></SectionField>
        <SectionField label="Form Title"><Input value={String(d.formTitle || "")} onChange={(e) => set({ ...d, formTitle: e.target.value })} placeholder="Put your hand up." /></SectionField>
        <div className="sm:col-span-2"><SectionField label="Form Description"><Textarea value={String(d.formDescription || "")} onChange={(e) => set({ ...d, formDescription: e.target.value })} rows={2} /></SectionField></div>
        <div className="sm:col-span-2"><SectionField label="Help Areas"><ListEditor value={(d.helpAreas || []) as string[]} onChange={(v) => set({ ...d, helpAreas: v })} placeholder="Stage & Sound Setup" /></SectionField></div>
        <SectionField label="Button Text"><Input value={String(d.buttonText || "")} onChange={(e) => set({ ...d, buttonText: e.target.value })} placeholder="Register to Volunteer" /></SectionField>
      </div>
    ),
  },
  {
    key: KirtanSaanjhContentSectionEnum.CONTRIBUTION,
    title: "Contribution Section",
    fields: (d, set) => (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SectionField label="Label"><Input value={String(d.label || "")} onChange={(e) => set({ ...d, label: e.target.value })} placeholder="Support the Movement" /></SectionField>
        <SectionField label="Title"><Input value={String(d.title || "")} onChange={(e) => set({ ...d, title: e.target.value })} placeholder="Chip in what you can." /></SectionField>
        <SectionField label="CTA Text"><Input value={String(d.ctaText || "")} onChange={(e) => set({ ...d, ctaText: e.target.value })} placeholder="Contribute Now" /></SectionField>
        <SectionField label="Currency"><Input value={String(d.currency || "")} onChange={(e) => set({ ...d, currency: e.target.value })} placeholder="AUD" /></SectionField>
        <SectionField label="HORAC Share %"><Input type="number" value={d.horacShare != null ? Number(d.horacShare) : ""} onChange={(e) => set({ ...d, horacShare: Number(e.target.value) })} placeholder="0.1" /></SectionField>
        <SectionField label="Background Image"><ImageField value={String(d.backgroundImage || "")} onChange={(v) => set({ ...d, backgroundImage: v })} placeholder="/kirtan-saanjh/contribution.jpg" /></SectionField>
        <SectionField label="HORAC Logo Image"><ImageField value={String(d.horacLogoImage || "")} onChange={(v) => set({ ...d, horacLogoImage: v })} placeholder="/kirtan-saanjh/horalogo.png" /></SectionField>
        <div className="sm:col-span-2"><SectionField label="Preset Amounts"><NumberListEditor value={(d.presetAmounts || []) as number[]} onChange={(v) => set({ ...d, presetAmounts: v })} /></SectionField></div>
        <div className="sm:col-span-2"><SectionField label="Description"><Textarea value={String(d.description || "")} onChange={(e) => set({ ...d, description: e.target.value })} rows={3} /></SectionField></div>
        <div className="sm:col-span-2"><SectionField label="HORAC Description"><Textarea value={String(d.horacDescription || "")} onChange={(e) => set({ ...d, horacDescription: e.target.value })} rows={3} /></SectionField></div>
      </div>
    ),
  },
  {
    key: KirtanSaanjhContentSectionEnum.COMMUNITY,
    title: "Community Section",
    fields: (d, set) => (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SectionField label="Label"><Input value={String(d.label || "")} onChange={(e) => set({ ...d, label: e.target.value })} placeholder="From the Community" /></SectionField>
        <SectionField label="Default Image"><ImageField value={String(d.defaultImage || "")} onChange={(v) => set({ ...d, defaultImage: v })} placeholder="/kirtan-saanjh/mountains.jpg" /></SectionField>
        <div className="sm:col-span-2"><SectionField label="Title"><Input value={String(d.title || "")} onChange={(e) => set({ ...d, title: e.target.value })} placeholder="Monthly updates & activities" /></SectionField></div>
        <div className="sm:col-span-2"><SectionField label="Description"><Textarea value={String(d.description || "")} onChange={(e) => set({ ...d, description: e.target.value })} rows={2} /></SectionField></div>
      </div>
    ),
  },
  {
    key: KirtanSaanjhContentSectionEnum.HEADER,
    title: "Header",
    fields: (d, set) => (
      <div className="grid grid-cols-1 gap-4">
        <SectionField label="Logo Image"><ImageField value={String(d.logoImage || "")} onChange={(v) => set({ ...d, logoImage: v })} placeholder="/kirtan-saanjh/log.png" /></SectionField>
        <SectionField label="Favicon" description="Browser tab icon. Use .ico or .png format."><ImageField value={String(d.favicon || "")} onChange={(v) => set({ ...d, favicon: v })} placeholder="/icons/favicon.ico" /></SectionField>
        <SectionField label="Nav Links"><NavLinkEditor value={(d.navLinks || []) as Parameters<typeof NavLinkEditor>[0]["value"]} onChange={(v) => set({ ...d, navLinks: v })} /></SectionField>
      </div>
    ),
  },
  {
    key: KirtanSaanjhContentSectionEnum.FOOTER,
    title: "Footer",
    fields: (d, set) => (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SectionField label="Sponsor Label"><Input value={String(d.sponsorLabel || "")} onChange={(e) => set({ ...d, sponsorLabel: e.target.value })} placeholder="With thanks to our partners" /></SectionField>
        <SectionField label="Logo Image"><ImageField value={String(d.logoImage || "")} onChange={(v) => set({ ...d, logoImage: v })} placeholder="/kirtan-saanjh/log.png" /></SectionField>
        <SectionField label="Footer Image"><ImageField value={String(d.footerImage || "")} onChange={(v) => set({ ...d, footerImage: v })} placeholder="/kirtan-saanjh/footer.png" /></SectionField>
        <SectionField label="Phone"><Input value={String(d.phone || "")} onChange={(e) => set({ ...d, phone: e.target.value })} placeholder="(02) 9059 8258" /></SectionField>
        <SectionField label="Website"><Input value={String(d.website || "")} onChange={(e) => set({ ...d, website: e.target.value })} placeholder="kirtan.adxps.com.au" /></SectionField>
        <SectionField label="Tagline"><Input value={String(d.tagline || "")} onChange={(e) => set({ ...d, tagline: e.target.value })} placeholder="One purpose. One community." /></SectionField>
        <SectionField label="Tagline Sub"><Input value={String(d.taglineSub || "")} onChange={(e) => set({ ...d, taglineSub: e.target.value })} placeholder="One heart. An AD Events initiative." /></SectionField>
        <div className="sm:col-span-2"><SectionField label="Copyright"><Textarea value={String(d.copyright || "")} onChange={(e) => set({ ...d, copyright: e.target.value })} rows={2} /></SectionField></div>
        <div className="sm:col-span-2"><SectionField label="Sponsors"><SponsorEditor value={(d.sponsors || []) as Parameters<typeof SponsorEditor>[0]["value"]} onChange={(v) => set({ ...d, sponsors: v })} /></SectionField></div>
      </div>
    ),
  },
];

function KirtanSectionItem({
  section,
  localData,
  setLocalData,
  saving,
  setSaving,
}: {
  section: SectionConfig;
  localData: Record<string, SectionData>;
  setLocalData: React.Dispatch<React.SetStateAction<Record<string, SectionData>>>;
  saving: string | null;
  setSaving: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const { data, isLoading, isError, refetch } = useGetKirtanSaanjhSectionContentQuery(section.key);
  const [update] = useUpdateKirtanSaanjhSectionContentMutation();

  const stored = localData[section.key];
  const hasLocal = stored !== undefined;
  const sectionData: SectionData = hasLocal ? stored : ((data?.data || {}) as SectionData);

  const setSectionData = useCallback(
    (newData: SectionData) => {
      setLocalData((prev) => ({ ...prev, [section.key]: newData }));
    },
    [section.key, setLocalData]
  );

  const hasChanges = hasLocal && JSON.stringify(stored) !== JSON.stringify(data?.data || {});

  async function handleSave() {
    setSaving(section.key);
    try {
      await update({ sectionId: section.key, data: sectionData }).unwrap();
      setLocalData((prev) => {
        const next = { ...prev };
        delete next[section.key];
        return next;
      });
      toast.success(`${section.title} saved`);
      refetch();
    } catch {
      toast.error(`Failed to save ${section.title}`);
    } finally {
      setSaving(null);
    }
  }

  return (
    <AccordionItem value={section.key}>
      <Card>
        <AccordionTrigger className="px-6 py-4 hover:no-underline">
          <div className="flex items-center gap-3 text-left">
            <CardTitle className="text-lg">{section.title}</CardTitle>
            {hasChanges && <span className="size-2 rounded-full bg-amber-500 shrink-0" title="Unsaved changes" />}
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-8"><Spinner /></div>
            ) : (
              <div className="space-y-4">
                {isError && (
                  <div className="flex items-center gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
                    <CloudAlertIcon className="size-4 shrink-0" />
                    <span>This section has no saved content yet. Fill it in and save to create it.</span>
                  </div>
                )}
                {section.fields(sectionData, setSectionData)}
                <div className="flex justify-end pt-2">
                  <Button onClick={handleSave} disabled={saving === section.key} size="sm">
                    <SaveIcon className="size-3.5 mr-1.5" />
                    {saving === section.key ? "Saving..." : hasChanges ? "Save Changes" : "Save"}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </AccordionContent>
      </Card>
    </AccordionItem>
  );
}

export function KirtanSaanjhContent() {
  const [saving, setSaving] = useState<string | null>(null);
  const [localData, setLocalData] = useState<Record<string, SectionData>>({});

  return (
    <Accordion type="multiple" className="w-full space-y-4">
      {SECTIONS.map((section) => (
        <KirtanSectionItem
          key={section.key}
          section={section}
          localData={localData}
          setLocalData={setLocalData}
          saving={saving}
          setSaving={setSaving}
        />
      ))}
    </Accordion>
  );
}
