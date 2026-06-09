// components/MapSection.tsx

import { ArrowRight, MapPin } from "lucide-react";

export default function Map() {
    return (
        <section
            style={{
                position: "relative",
                width: "100%",
                height: "350px",
                overflow: "hidden",
            }}
        >
            <iframe
                title="Van Dijk Bouw location map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=5.9700%2C50.8820%2C5.9900%2C50.8940&layer=mapnik"
                width="100%"
                height="100%"
                loading="lazy"
                style={{
                    border: 0,
                    display: "block",
                    width: "100%",
                    height: "100%"
                }}
            />

            <div style={{ position: "absolute", inset: 0, zIndex: 1 }} />

            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -100%)",
                    zIndex: 2,
                    pointerEvents: "none",
                }}

            >
                <MapPin size={42} color="#111111" fill="#eab308" strokeWidth={2} />
            </div>




            <div
                style={{
                    position: "absolute",
                    top: "40px",
                    left: "max(24px, calc((100vw - 1080px) / 2 + 24px))",
                    width: "300px",
                    maxWidth: "calc(100% - 48px)",
                    borderRadius: "6px",
                    backgroundColor: "#ffffff",
                    padding: "24px",
                    boxShadow: "0 18px 40px rgba(0,0,0,0.12)",
                    zIndex: 3,
                }}
            >
                <h3
                    style={{
                        fontSize: "18px",
                        fontWeight: 700,
                        color: "#000000",
                        marginBottom: "8px",
                    }}
                >
                    Van Dijk Bouw
                </h3>

                <p
                    style={{
                        fontSize: "14px",
                        color: "#4b5563",
                        margin: 0,
                        marginBottom: "22px",
                    }}
                >
                    Heerlen, Netherlands
                </p>

                <div
                    style={{
                        height: "1px",
                        backgroundColor: "#e5e7eb",
                        marginBottom: "18px",
                    }}
                />

                <a
                    href="https://www.google.com/maps/search/?api=1&query=Heerlen%20Train%20Station"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        color: "#111827",
                        fontSize: "14px",
                        fontWeight: 700,
                        textDecoration: "none",
                        width: "100%",
                    }}
                >
                    <span
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "12px",
                        }}  
                    
                    >
                        <MapPin size={18} color="#eab308"/>
                        View on Google Maps
                    </span>
                    <ArrowRight size={16}/>

                </a>



            </div>
        </section>



    )
}