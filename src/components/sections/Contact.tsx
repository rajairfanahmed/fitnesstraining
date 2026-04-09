"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-primary text-black">
      <div className="container mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
           <h2 className="text-6xl md:text-9xl font-heading font-black uppercase leading-[0.8]">
            Start<br />Now
           </h2>
           <p className="mt-8 text-xl font-medium max-w-md">
            Mediocrity is a choice. Choose violence against your limits.
           </p>
        </div>

        <form className="space-y-8">
            <div className="group relative">
                <input type="text" placeholder="NAME" className="w-full bg-transparent border-b-2 border-black/20 py-4 text-xl font-bold uppercase placeholder:text-black/40 focus:outline-none focus:border-black transition-colors" />
            </div>
            <div className="group relative">
                <input type="email" placeholder="EMAIL" className="w-full bg-transparent border-b-2 border-black/20 py-4 text-xl font-bold uppercase placeholder:text-black/40 focus:outline-none focus:border-black transition-colors" />
            </div>
            <div className="group relative">
                <input type="tel" placeholder="PHONE" className="w-full bg-transparent border-b-2 border-black/20 py-4 text-xl font-bold uppercase placeholder:text-black/40 focus:outline-none focus:border-black transition-colors" />
            </div>
            
            <button type="submit" className="px-12 py-4 bg-black text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors duration-300">
                Initiate
            </button>
        </form>
      </div>
    </section>
  );
}
