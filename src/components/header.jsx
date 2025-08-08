import { useCart } from "../context/contextcart";
import { Coins, Store } from 'lucide-react';

export default function Header() {
  const { credits } = useCart();

  return (
    <header className="relative bg-gradient-to-r from-gray-900 via-black to-gray-800 text-white shadow-lg overflow-hidden border-b border-amber-700/30">
      {/* Background Pattern - More Subtle */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(245,158,11,0.3),transparent)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(217,119,6,0.2),transparent)]"></div>
      </div>

      <div className="relative px-6 py-4 flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo Section */}
        <div className="flex items-center gap-3 group">
          <div className="p-2 bg-amber-600/20 rounded-lg backdrop-blur-sm group-hover:bg-amber-600/25 transition-all duration-300 border border-amber-600/30">
            <Store className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">
              DripLink
            </h1>
            <p className="text-xs text-amber-200/80 opacity-80 -mt-1">Subtitle Store</p>
          </div>
        </div>

        {/* Credits Section */}
        <div className="flex items-center gap-3">
          <div className="bg-amber-600/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-amber-600/20 hover:bg-amber-600/15 hover:border-amber-600/30 transition-all duration-300 group">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-amber-600/20 rounded-full group-hover:bg-amber-600/25 transition-colors duration-300">
                <Coins className="w-4 h-4 text-amber-300" />
              </div>
              <div className="text-right">
                <p className="text-xs text-amber-200/80 opacity-80">Credits</p>
                <p className="text-lg font-bold text-amber-300">{credits}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Golden Glow - More Subtle */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-600/40 to-transparent"></div>
    </header>
  );
}
