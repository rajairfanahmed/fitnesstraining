export default function Facilities() {

  return (
    <section id="facilities" className="py-32 bg-zinc-950 text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-12">
            <h2 className="text-5xl md:text-8xl font-heading font-black uppercase text-center mb-20">
                The <span className="text-stroke">Forge</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-[100vh]">
                <div className="md:col-span-8 bg-zinc-800 relative group overflow-hidden">
                    <div className="absolute inset-0 bg-[url('/images/gym_facility_main_1766888989756.png')] bg-cover bg-center group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute bottom-4 left-4 font-bold uppercase z-10">Main Floor</div>
                </div>
                <div className="md:col-span-4 flex flex-col gap-4">
                    <div className="flex-1 bg-zinc-700 relative group overflow-hidden">
                        <div className="absolute inset-0 bg-neutral-700 group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute bottom-4 left-4 font-bold uppercase z-10">Cardio Deck</div>
                    </div>
                    <div className="flex-1 bg-zinc-600 relative group overflow-hidden">
                        <div className="absolute inset-0 bg-neutral-600 group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute bottom-4 left-4 font-bold uppercase z-10">Recovery Sauna</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
