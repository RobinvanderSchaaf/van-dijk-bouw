import Image from "next/image";


export default function Navbar(){
    return (
        <nav className="absolute top-8 left-0 right-0 z-50">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-8">
                    <Image
                        src="/images/project-4.png"
                        alt="Van Dijk Bouw"
                        width={320}
                        height={100}
                        priority
  
                    />
                    <div className=" hidden md:flex items-center gap-8 text-white font-medium">
                        <a href="#" className="transition-colors duration-200 hover:text-yellow-400">Home</a>
                        <a href="#" className="transition-colors duration-200 hover:text-yellow-400">Services</a>
                        <a href="#" className="transition-colors duration-200 hover:text-yellow-400">Projects</a>
                        <a href="#" className="transition-colors duration-200 hover:text-yellow-400">About</a>
                        <a href="#" className="transition-colors duration-200 hover:text-yellow-400">Contact</a>
                    </div>
            </div>
        </nav>








    )
}