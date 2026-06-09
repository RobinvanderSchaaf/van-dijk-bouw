import Image from "next/image";

export default function Footer(){
    return(
        <footer className="bg-zinc-950 text-white relative z-10">
            <div className="mx-auto max-w-7xl px-6 py-12">

                <div className="grid gap-12 md:grid-cols-3">
                    <div>
                        <Image
                            src="/images/project-4.png"
                            alt="Van Dijk Bouw"
                            width={320}
                            height={100}
                            priority
                          
                        />

                        <p className="mt-4 text-gray-400">
                            Quality construction and renovation services
                            throughout Limburg.
                        </p>
                    </div>

                    <div>
                        <h4 className="mb-4 font-semibold">
                            Services
                        </h4>

                        <ul className="space-y-2 text-gray-400">
                            <li>Renovations</li>
                            <li>Extensions</li>
                            <li>Bathrooms</li>
                            <li>Roofing</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="mb-4 font-semibold">
                            Contact
                        </h4>

                        <ul className="space-y-2 text-gray-400">
                            <li>Heerlen, Limburg</li>
                            <li>+31 6 12345678</li>
                            <li>info@vandijkbouw.nl</li>
                        </ul>
                    </div>

                </div>

                <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
                    © 2026 Van Dijk Bouw. All rights reserved.
                </div>
            </div>
        </footer>
    );
}