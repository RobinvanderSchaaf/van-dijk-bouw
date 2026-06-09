import Navbar from "@/components/Navbar";
import Image from "next/image"; 
import SectionTitle from "@/components/sections/SectionTitle";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import Footer from "@/components/sections/Footer";
import CTA from "@/components/sections/CTA";
import{BadgeCheck, ShieldCheck, HardHat, Trophy, Check} from "lucide-react";

export default function Home(){
  return (
    <main>
      <Navbar />

      <section className="relative h-screen overflow-hidden pt-24">
        <Image
          src="/images/hero-construction.jpg"
          alt="Construction site"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
        <div className="relative flex h-full items-center">
          <div className="mx-auto max-w-8xl px-6">
            <h1 className="max-w-5xl text-4xl md:text-7xl lg:text-8xl font-bold text-white md:text-7xl">
              Trusted Construction & Renovation Experts in Limburg
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-gray-200 md:text-xl">
              Over 20 years of experience delivering high-quality renovation,
              extension and residential construction projects.
            </p>

            <div className="mt-10 flex gap-4">
              <button className="rounded bg-yellow-500 px-8 py-4 font-semibold text-black transition-all duration-300 hover:bg-yellow-400 hover:-translate-y-1">
                Request a Quote
              </button>

              <button className="rounded border border-white px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-black hover:-translate-y-1">
                View Projects
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-900 py-24">
        <div className="mx-auto max-w-7xl px-6">

          <SectionTitle
            title="Why Homeowners Choose Us"
            subtitle="We deliver quality craftsmanship, transparent pricing and dependable project management."
          />

          <div className="grid gap-8 md:grid-cols-4">
            <div className="rounded-lg border p-8 text-center">
              
              <div className="mb-4 flex justify-center">
                <HardHat
                  size={36}
                  className="mb-4 text-yellow-500"
                />
              </div>
              <h3 className="text-4xl font-bold text-yellow-500">
                500+
              </h3>
              <p className="mt-2 font-medium">
                Projects Completed
              </p>
            </div>

            <div className="rounded-lg border p-8 text-center">
                <div className="mb-4 flex justify-center">
                <Trophy
                  size={36}
                  className="mb-4 text-yellow-500"
                />
              </div>
              <h3 className="text-4xl font-bold text-yellow-500">
                20+
              </h3>
              <p className="mt-2 font-medium">
                Years of Experience
              </p>
            </div>

            <div className ="rounded-lg border p-8 text-center">
                <div className="mb-4 flex justify-center">
                <ShieldCheck
                  size={36}
                  className="mb-4 text-yellow-500"
                />
              </div>
              <h3 className="text-4xl font-bold text-yellow-500">
                100%
              </h3>   
              <p className="mt-2 font-medium">
                Fully Insured
              </p>        
            </div>

            <div className="rounded-lg border p-8 text-center">
                <div className="mb-4 flex justify-center">
                <Check
                  size={36}
                  className="mb-4 text-yellow-500"
                />
              </div>
              <h3 className="text-4xl font-bold text-yellow-500">
                Fixed
              </h3>
              <p className="mt-2 font-medium">
                Upfront Pricing
              </p>
            </div>
          </div>
        </div>      
      </section>  

      <FeaturedProjects />

      <Services />

      <Testimonials />

      <CTA />

      <Footer />
    </main>
  );
}

