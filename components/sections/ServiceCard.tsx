import { LucideIcon } from "lucide-react";

type ServiceCardProps = {
    title: string;
    description: string;
    icon: LucideIcon;
};

export default function ServiceCard({
    title,
    description,
    icon: Icon,
}: ServiceCardProps) {
    return (
        <div className="group rounded-xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="mb-6">
                <Icon 
                    size={40}
                    className="text-yellow-500 transition-transform duration-300 group-hover:scale-110"
                />
            </div>
            
            
            
            
            <h3 className="mb-4 text-2xl font-bold text-gray-900">
                {title}
            </h3>

            <p className="min-h-[80px] text-gray-600">
                {description}
            </p>

            <button className="mt-6 font-semibold text-yellow-500 transition group-hover:text-yellow-600">
                Learn More 
            </button>
        </div>
    );
}