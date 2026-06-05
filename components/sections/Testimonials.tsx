export default function Testimonials(){
    const testimonials = [
        {
            name: "Mark Janssen",
            location: "Maastricht",
            text: "Excellent communication and quality workmanship. The renovation was completed exactly as promised.",
        },
        {
            name: "Sophie Vermeer",
            location: "Heerlen",
            text: "Professional team, clear pricing and outstanding results. Highly recommended.",

        },
        {
            name: "Peter de Vries",
            location: "Sittard",
            text: "Our extension exceeded expectations. Great attention to detail throughout the project.",

        },
    ];


    return(
        <section className="bg-zinc-900 py-24">
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-16 text-center">
                    <span className="font-semibold text-yellow-500">
                        TESTIMONIALS
                    </span>

                    <h2 className="mt-4 text-5xl font-bold text-white">
                        Trusted By Homeowners Across Limburg
                    </h2>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {testimonials.map((testimonial) =>(
                        <div 
                            key={testimonial.name}
                            className="rounded-xl bg-white/5 p-8 border border-white/10"
                        >
                            <div className="mb-4 text-yellow-500">
                                 ★★★★★
                            </div>

                            <p className="text-gray-300">
                                {testimonial.text}
                            </p>

                            <div className="mt-6">
                                <p className="font-semibold text-white">
                                    {testimonial.name}
                                </p>

                                <p className="text-sm text-gray-400">
                                    {testimonial.location}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}