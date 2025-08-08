import { Eye, ShoppingCart } from 'lucide-react';

export default function EmptyCollection({ setShowPreview }) {
  return (
    <div className="text-center py-20">
      <div className="relative mb-8">
        <div className="w-16 h-16 mx-auto bg-gradient-to-br from-yellow-100 to-amber-200 rounded-full flex items-center justify-center shadow-2xl border-4 border-yellow-300">
          <Eye className="w-6 h-6 text-yellow-600" />
        </div>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-4">Your Collection Awaits</h3>
      <p className="text-md text-gray-600 max-w-lg mx-auto mb-8">Start building your subtitle library to unlock preview features</p>
      <button onClick={() => setShowPreview(false)} className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-white px-6 py-2 rounded-full font-bold">
        <ShoppingCart className="w-3 h-3" /> Explore Templates
      </button>
    </div>
  );
}
