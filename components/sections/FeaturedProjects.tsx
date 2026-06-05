import Image from 'next/image';

export default function FeaturedProjects() {
    const projects = [
        {
            title: "Modern Kitchen Renovation",
            image: "/images/project-1.jpg",
            description: "Premium kitchen renovation in Maastricht",
            price: "€45k",
            timespan: "8 weeks"
        },
        {
            title: "Luxury Bathroom Remodel",
            image: "/images/project-2.jpg",
            description: "Luxury bathroom remodel in Heerlen",
            price: "€34k",
            timespan: "5 weeks"
        },
        {
            title: "Home Extension",
            image: "/images/project-3.jpg",
            description: "Beautiful home extension in Sittard",
            price: "€70k",
            timespan: "3 weeks"
        },
    ];

    return (
        <section className="bg-gray-50 py-24">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="mb-12 text-center text-4xl font-bold text-gray-900">
                    Recent Projects
                </h2>
                    <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
                        {projects.map((project) => (
                        <div
                            key={project.title}
                            className="overflow-hidden rounded-xl bg-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                        >
                            <div className="group relative h-72 overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 flex items-end">
                                    <div
                                        className="
                                        w-full
                                        translate-y-[60%]
                                        bg-black/60
                                        p-6
                                        text-white
                                        backdrop-blur-sm
                                        transition-all
                                        duration-500
                                        group-hover:translate-y-0
                                        "
                                    >
                                    
                                        <h3 className="text-xl font-bold"  >    
                                            {project.title}
                                        </h3>

                                        <p className="mt-2 text-sm text-gray-200">
                                            {project.description}
                                        </p>

                                        <div className="mt-4 flex gap-2">
                                            <span className="rounded-full bg-yellow-500 px-4 py-2 text-xs font-semibold text-black">
                                                {project.price}
                                            </span>

                                            <span className="rounded-full bg-white/20 px-3 py-2 text-xs">
                                                {project.timespan}                                       
                                            </span>
                                        
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>              
                        ))}
                    </div>  
            </div>
        </section>
    );
}