// components/ContactSection.tsx
"use client";
import { useState } from "react";
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    ArrowRight,
} from "lucide-react"

export default function ContactSection() {
    const [message, setMessage] = useState("");
    return (
        <section className="bg-white py-16">
            <div className="mx-auto"
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    maxWidth: "1180px",
                    gap: "32px",
                    padding: "0 24px",
                }}  

            >
                <div className="w-full border border-gray-100 p-8 shadow-lg"
                    style={{
                        flex: "1 1 320px",
                        maxWidth: "360px",
                        borderRadius: "6px",
                        backgroundColor: "#fafafa",
                        padding: "32p"
                    }}

                >
                    <ContactInfo
                        icon={<Phone size={18} />}
                        title="Phone"
                        lines={["+31 6 12345678", "Mon - Fri: 8:00 - 17:00"]}
                    />

                    <ContactInfo
                        icon={<Mail size={18} />}
                        title="Email"
                        lines={["info@vandijkbouw.nl", "We'll reply as soon as possible"]}
                    />

                    <ContactInfo
                        icon={<MapPin size={18} />}
                        title="Location"
                        lines={["Limburg, Netherlands", "Servind all surrounding areas"]}
                    />

                    <ContactInfo
                        icon={<Clock size={18} />}
                        title="Working Hours"
                        lines={["Monday - Friday: 8:00 - 17:00", "Saturday: By Appointment"]}
                        isLast
                    />
                </div>

                <form
                    id="contact-form"
                    className="w-full border border-gray-100 bg-white p-8 shadow-xl"

                    style={{
                        flex: "1 1 520px",
                        borderRadius: "6px",
                    }}
                >
                    <h2 className="mb-8 text-3xl font-bold text-black">
                        Send Us a Message
                    </h2>

                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                        gap: "20px",
                    }}
                    >
                        <Field label="Full Name" placeholder="Enter your full name" />
                        <Field label="Email Address" placeholder="Enter your email address" />
                        <Field label="Phone Number" placeholder="Enter your phone number" />
                        <Field label="Subject" placeholder="What is this regarding" />
                    </div>

                    <div className="mt-6">
                        <label className="mb-2 block text-sm font-medium text-black">
                            Your Message
                        </label>
                        <div
                            style={{
                                position: "relative",
                            }}
                        >
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Tell us about your project..."
                                maxLength={500}
                                className="border border-gray-300 text-sm text-black outline-none focus:border-yellow-500"
                                style={{
                                    minHeight: "150px",
                                    width: "100%",
                                    resize: "none",
                                    borderRadius: "6px",
                                    padding: "14px 16px 42px",
                                }}
                            />

                            <span
                                style={{
                                    position: "absolute",
                                    right: "14px",
                                    bottom: "12px",
                                    fontSize: "12px",
                                    color: message.length >= 500 ? "#dc2626" : "#6b7280",
                                    pointerEvents: "none",
                                }}
                            >
                                {message.length}/500
                            </span>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="inline-flex items-center justify-center bg-yellow-500 text-sm font-bold text-black transition hover:bg-yellow-400"
                        style={{
                            marginTop: "24px",
                            padding: "14px 28px",
                            borderRadius: "6px",
                            gap: "14px",
                            whiteSpace: "nowrap",
                            lineHeight: "1",
                            alignItems: "center",
                            flexDirection: "row",
                            display: "inline-flex",

                        }}
                    >
                        <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>Request a Quote</span>
                        <ArrowRight size={18} style={{ flexShrink: "0" }} />
                    </button>
                </form>
            </div>
        </section>
    );
}

function ContactInfo({
    icon,
    title,
    lines,
    isLast = false,
}: {
    icon: React.ReactNode;
    title: string;
    lines: string[];
    isLast?: boolean;
}) {
    return (
        <div style={{
            paddingBottom: isLast ? "0" : "32px",
            marginBottom: isLast ? "0" : "32px",
            borderBottom: isLast ? "none" : "1px solid #e5e7eb",
        }}>
            <div className="flex items-start gap-4">
                <div
                    className="flex shrink-0 items-center justify-center rounded-[6px] bg-black text-yellow-500"
                    style={{ width: "44px", height: "44px", borderRadius: "6px", }}
                >
                    {icon}
                </div>

                <div>
                    <h3 className="mb-1 text-sm font-bold text-black">{title}</h3>

                    {lines.map((line) => (
                        <p key={line} className="text-sm leading-6 text-gray-600">
                            {line}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
}

function Field({
    label,
    placeholder,
}: {
    label: string;
    placeholder: string;

}) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label className="mb-2 text-sm font-medium text-black">
                {label}
            </label>

            <input
                type="text"
                placeholder={placeholder}
                className="border border-gray-300 text-sm text-black outline-none focus:border-yellow-500"
                style={{
                    height: "46px",
                    width: "100%",
                    borderRadius: "6px",
                    padding: "0 16px",
                }}
            />
        </div>
    );
}