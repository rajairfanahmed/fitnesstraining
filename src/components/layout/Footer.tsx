export default function Footer() {
  return (
    <footer className="bg-black text-white py-20 px-4 md:px-12 border-t border-white/10">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        <div>
          <h2 className="text-6xl md:text-9xl font-black uppercase leading-none opacity-20 hover:opacity-100 transition-opacity duration-500">
            Vigor
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-12 text-sm text-gray-400">
          <div>
            <h3 className="text-white uppercase font-bold mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#coaches" className="hover:text-white transition-colors">Coaches</a></li>
              <li><a href="#membership" className="hover:text-white transition-colors">Membership</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white uppercase font-bold mb-4">Connect</h3>
            <ul className="space-y-2">
              <li>Instagram</li>
              <li>Twitter</li>
              <li>Email</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-20 text-center text-xs text-gray-600 uppercase tracking-widest">
        © 2026 VIGOR FITNESS. MADE FOR GREATNESS.
      </div>
    </footer>
  );
}
