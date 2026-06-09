import Image from "next/image";

import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/Navbar";
import { ArrowRight, PhoneIcon } from "lucide-react";
import Contact from "@/components/sections/Contact";
import Map from "@/components/sections/Map";

export default function contact() {
    return (
        <main>

            <Navbar />

            {/* Hero */}

            <section className="relative h-screen overflow-hidden">
                <Image
                    src="/images/hero-construction.jpg"
                    alt="Contruction"
                    fill
                    priority
                    className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />

                <div className="relative z-10 flex h-full items-center px-6">
                    <div className="pt-52">
                        <p className="mb-6 text-sm font-semibold tracking-[0.2em] text-yellow-500">
                            CONTACT US
                        </p>

                        <h1 className="max-w-4xl text-6xl md:text-7xl font-bold leading-tight text-white">
                            Let's Discuss
                            <br />
                            Your Next Project
                        </h1>

                        <p className="mt-6 max-w-xl text-lg text-gray-200">
                            Whether you're planning a renovation, extension or new build,
                            we're here to help.
                        </p>

                        <div className="mt-10 flex gap-4">
                            <button className="flex rounded-lg items-center gap-2 bg-yellow-500 px-8 py-4 font-semibold text-black transition-all duration-300 hover:bg-yellow-400">
                                <PhoneIcon className="h-4 w-4" size={20} />
                                Call Us
                                <ArrowRight className="ml-4 h-5 w-5 translate-x-3" />
                            </button>


                            <a href="#contact-form">
                                <button className="flex rounded-lg gap-2 border border-white px-8 py-4 font-semibold text-white hover:bg-white hover:text-black">
                                    Request a Quote
                                    <ArrowRight className="ml-4 h-5 w-5" />
                                </button>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Contact />
            <Map />
            <CTA />

            <Footer />




        </main>
    )

}