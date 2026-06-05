export default function CTA(){
    return(
        <section className="bg-yellow-500 py-24">  
        <div className="mx-auto max-w-5xl px-6 text-center">
            <h2 className="text-5xl font-bold text-black">
                Ready to start your project?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-black/80">
                Whether you're planning a renovation, extension or complete
                remodel, our team is ready to help.
            </p>

            <button className="mt-10 rounded-lg bg-black px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                Request a free quote
            </button>

        </div>
        </section>
    );
}