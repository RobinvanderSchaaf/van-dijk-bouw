"use client";
import ServiceCard from "@/components/sections/ServiceCard";
import {
    Hammer,
    HousePlus,
    Bath,
    Construction,
} from "lucide-react";
import StaggerContainer from "../StaggerContainer";
import FadeIn from "../FadeIn";

export default function Services(){
    return (
        <section className="bg-white py-24">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mb-16 text-center">
                    <span className="font-semibold text-yellow-500">
                        Our Services
                    </span>

                    <h2 className="mt-4 text-5xl font-bold text-gray-900">
                        Construction & Renovation Solutions
                    </h2>

                    <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
                        We provide complete construction and renovation services
                        for homeowners throughout Limburg.
                    </p>
                </div>
                <StaggerContainer>
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    
                        <FadeIn>
                            <ServiceCard
                            title="Renovations"
                            description="Complete home renovations tailored to your vision and budget"
                            icon={Hammer}
                            />
                        </FadeIn>
                        
                        <FadeIn>
                            <ServiceCard
                            title="Extensions"
                            description="Expand your living space with professionally built extensions"
                            icon={HousePlus}
                            />
                        </FadeIn>

                        <FadeIn>
                            <ServiceCard
                            title="Bathrooms"
                            description="Modern bathroom renovations with premium finishes."
                            icon={Bath}
                            />

                        </FadeIn>                        

                        <FadeIn>
                            <ServiceCard
                            title="Roofing"
                            description="Reliable roofing solutions and repairs built to last."
                            icon={Construction}
                            />
                        </FadeIn>                        
                    </div>
                </StaggerContainer>
            </div>
        </section>
    );
}