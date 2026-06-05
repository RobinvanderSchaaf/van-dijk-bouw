import Image from 'next/image';

export default function FeaturedProjects() {
    const projects = [
        {
            title: "Modern Kitchen Renovation",
            image: "/images/project-1.jpg",
        },
        {
            title: "Luxury Bathroom Remodel",
            image: "/images/project-2.jpg",
        },
        {
            title: "Home Extension",
            image: "/images/project-3.jpg",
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
                            <div className="relative h-64">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-900">
                                    {project.title}
                                </h3>
                            </div> 
                        </div>              
                        ))}
                    </div>   
            </div>
        </section>
    );
}