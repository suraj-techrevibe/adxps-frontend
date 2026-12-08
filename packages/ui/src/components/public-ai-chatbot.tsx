"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Bot, ExternalLink, MessageCircle, Send, X } from "lucide-react";
import ReactMarkdown from "react-markdown";

import { cn } from "@workspace/ui/lib/utils";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
  links?: { label: string; href: string }[];
};

type PublicAiChatbotProps = {
  appName?: string;
  className?: string;
};

const welcome = `Hi! I'm AD AI, your AI assistant from AD Express Services. 👋

From planning your next trip to finding the right education, financial or business services, I'm here to help.

How can I assist you today?`;

const quickQuestions = [
  "Book a flight",
  "Explore study and visa services",
  "Tax & financial assistance",
  "Talk to a human expert",
];

function localAnswer(question: string, appName?: string) {
  const value = question.toLowerCase();

  if (/(privacy|personal data)/.test(value)) {
    return {
      content:
        "The current Privacy Policy explains how the relevant ADXPS module handles personal information. Please read the official policy before submitting sensitive information.",
      links: [{ label: "Read Privacy Policy", href: "/privacy-policy" }],
    };
  }

  if (/(term|condition|refund|cancel)/.test(value)) {
    return {
      content:
        "Terms of Service contain the applicable service, booking, payment, cancellation, and user responsibilities. Please review the official terms for the module you are using.",
      links: [{ label: "Read Terms of Service", href: "/terms-of-service" }],
    };
  }

  if (/(event|ticket|venue|reservation)/.test(value)) {
    return {
      content:
        "Published events can include schedules, venues, ticket options, reservations, and checkout instructions. Open the public Events area for current information.",
      links: [{ label: "View public events", href: "/events" }],
    };
  }

  if (/(travel|flight|package|visa|insurance|destination|trip)/.test(value)) {
    return {
      content:
        "ADXPS Travel provides published travel packages, flight services, visa assistance, insurance information, and travel enquiries. Availability and pricing must be confirmed from the current listing.",
      links: [
        { label: "Browse packages", href: "/packages" },
        { label: "Book a flight", href: "/book-flight" },
      ],
    };
  }

  if (
    /(tax|refund|remit|currency|consult|career|contact|support|phone|email)/.test(
      value,
    )
  ) {
    return {
      content:
        "For service-specific, taxation, remittance, career, or account questions, use the public contact or consultation flow so the ADXPS team can provide an accurate response.",
      links: [
        { label: "Contact ADXPS", href: "/contact" },
        { label: "Request consultation", href: "/consultation" },
      ],
    };
  }

  return {
    content: `I can help with public information about ADXPS${appName ? ` ${appName}` : ""}, including services, FAQs, policies, travel, events, and contact options. I do not have access to private or admin data.`,
    links: [
      { label: "Browse FAQs", href: "/#faqs" },
      { label: "Contact us", href: "/contact" },
    ],
  };
}

export function PublicAiChatbot({ appName, className }: PublicAiChatbotProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [launcherIcon, setLauncherIcon] = useState<string>();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome", role: "assistant", content: welcome },
  ]);
  const isEventDetailPage =
    appName === "Events" &&
    pathname?.startsWith("/events/") &&
    pathname.split("/").filter(Boolean).length === 2;

  useEffect(() => {
    const apiBase = process.env.NEXT_PUBLIC_DOMAIN_API;
    if (!apiBase) return;

    let active = true;
    fetch(
      `${apiBase.replace(/\/$/, "")}/site-content/public/CORE/CHATBOT_ICON`,
      { cache: "no-store" },
    )
      .then(async (response) => {
        if (!response.ok) return;
        const content = (await response.json()) as { body?: unknown };
        if (typeof content.body !== "string") return;
        const url = content.body.trim();
        const isLocalPath = url.startsWith("/") && !url.startsWith("//");
        const isWebUrl =
          url.startsWith("https://") || url.startsWith("http://");
        if (active && (isLocalPath || isWebUrl)) setLauncherIcon(url);
      })
      .catch(() => {
        // Keep the built-in icon when the optional setting is unavailable.
      });

    return () => {
      active = false;
    };
  }, []);

  async function ask(raw: string) {
    const question = raw.trim();
    if (!question || busy) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: question,
    };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setBusy(true);

    try {
      const endpoint =
        process.env.NEXT_PUBLIC_AI_CHAT_ENDPOINT ??
        (process.env.NEXT_PUBLIC_DOMAIN_API
          ? `${process.env.NEXT_PUBLIC_DOMAIN_API.replace(/\/$/, "")}/ai/chat`
          : undefined);
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            message: question,
            app: appName,
            page: window.location.pathname,
            history: messages.slice(-8),
          }),
        });
        if (!response.ok) throw new Error("AI endpoint unavailable");
        const result = (await response.json()) as {
          answer?: string;
          links?: { label: string; href: string }[];
        };
        const answer = result.answer;
        if (answer) {
          setMessages((current) => [
            ...current,
            {
              id: `assistant-${Date.now()}`,
              role: "assistant",
              content: answer,
              links: result.links,
            },
          ]);
          return;
        }
      }
    } catch {
      // Deterministic public fallback is used when the AI gateway is unavailable.
    } finally {
      setBusy(false);
    }

    const answer = localAnswer(question, appName);
    setMessages((current) => [
      ...current,
      { id: `fallback-${Date.now()}`, role: "assistant", ...answer },
    ]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(input);
  }

  return (
    <div
      className={cn(
        "fixed bottom-5 right-5 z-[60]",
        isEventDetailPage && "bottom-14 lg:bottom-5",
        className,
      )}
    >
      {open && (
        <section
          className="mb-3 flex h-[min(650px,calc(100vh-7rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
          aria-label="ADXPS public AI assistant"
        >
          <header className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
            <div className="flex items-center gap-3">
              {launcherIcon ? (
                <Image
                  src={launcherIcon}
                  alt=""
                  width={36}
                  height={36}
                  unoptimized
                  className="size-9 object-contain"
                />
              ) : (
                <Bot className="size-5" />
              )}
              <div>
                <p className="font-display font-semibold">AD AI</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className="rounded-lg p-2 hover:bg-white/10"
            >
              <X className="size-4" />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-muted/20 p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-6",
                  message.role === "user"
                    ? "ml-auto rounded-br-sm bg-primary text-primary-foreground"
                    : "rounded-bl-sm border bg-background",
                )}
              >
                {message.role === "assistant" ? (
                  <div className="space-y-2 [&_a]:font-medium [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:leading-6 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5">
                    <ReactMarkdown>{message.content}</ReactMarkdown>
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{message.content}</p>
                )}
                {message.links?.length ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {message.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium hover:bg-muted"
                      >
                        {link.label}
                        <ExternalLink className="size-3" />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            {messages.length === 1 ? (
              <div className="space-y-2 pt-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Quick actions:
                </p>
                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => void ask(question)}
                    className="block w-full rounded-xl border bg-background px-3 py-2 text-left text-xs hover:bg-muted"
                  >
                    {question}
                  </button>
                ))}
              </div>
            ) : null}
            {busy ? (
              <div
                className="flex max-w-[88%] items-center gap-2 rounded-2xl rounded-bl-sm border bg-background px-3.5 py-2.5 text-sm text-muted-foreground"
                role="status"
                aria-live="polite"
              >
                <span className="flex gap-1" aria-hidden="true">
                  <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-current" />
                </span>
                Thinking…
              </div>
            ) : null}
          </div>

          <form onSubmit={submit} className="border-t bg-background p-3">
            <div className="flex items-end gap-2 rounded-xl border bg-muted/30 p-2">
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    void ask(input);
                  }
                }}
                rows={1}
                placeholder="Ask me anything…"
                aria-label="Message the ADXPS assistant"
                className="max-h-24 min-h-9 flex-1 resize-none bg-transparent px-1 py-1 text-sm outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || busy}
                aria-label="Send message"
                className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground disabled:opacity-50"
              >
                <Send className="size-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              Powered by AD Express Services
            </p>
          </form>
        </section>
      )}

      {!open ? (
        <button
          type="button"
          aria-label="Open ADXPS public AI assistant"
          onClick={() => setOpen(true)}
          className="flex size-16 items-center justify-center rounded-full p-0 transition hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {launcherIcon ? (
            <Image
              src={launcherIcon}
              alt=""
              width={64}
              height={64}
              unoptimized
              className="size-full object-contain"
            />
          ) : (
            <MessageCircle className="size-10 text-primary" />
          )}
        </button>
      ) : null}
    </div>
  );
}
