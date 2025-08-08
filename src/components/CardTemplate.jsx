import { ShoppingCart, Check, Crown } from 'lucide-react';
import { getTemplateStyle } from '../data/template';

export default function TemplateCard({ template, isPurchased, isFree, addToCart }) {
  const templateStyle = getTemplateStyle(template.styleClass);

  // Adjust subtitle text size safely (avoid replace on missing text-xl)
  const previewTextClass = templateStyle.style.includes('text-xl')
    ? templateStyle.style.replace('text-xl', 'text-base')
    : `${templateStyle.style} text-base`;

  return (
    <div className="group relative bg-white rounded-xl shadow-lg border border-yellow-100 hover:border-yellow-300 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 overflow-hidden">
      {/* Status Badges */}
      <div className="absolute top-3 right-3 z-20 flex gap-2">
        {isPurchased && (
          <div className="bg-green-500 text-white p-1.5 rounded-full shadow-md animate-bounce flex items-center justify-center">
            <Check className="w-3 h-3" />
          </div>
        )}
        <div
          className={`px-2 py-1 rounded-full text-xs font-bold shadow-md flex items-center gap-1
            ${isFree
              ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white'
              : 'bg-gradient-to-r from-yellow-400 to-amber-500 text-white'
            }`}
        >
          {isFree ? 'FREE' : <><Crown className="w-3 h-3" /> PREMIUM</>}
        </div>
      </div>

      {/* Preview */}
      <div className="relative h-32 bg-gradient-to-br from-gray-900 via-black to-gray-800 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(250,204,21,0.3),transparent)]"></div>
        </div>
        <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center px-4">
          <div className={`text-center transition-transform duration-500 group-hover:scale-110 ${previewTextClass}`}>
            {template.preview}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 text-center space-y-3">
        <h3 className="text-lg font-bold text-gray-800 group-hover:text-yellow-600">{template.name}</h3>
        <p className="text-xs text-gray-600 italic">{templateStyle.description}</p>

        {/* Pricing */}
        <div className="py-2">
          {isFree ? (
            <span className="bg-green-50 border-2 border-green-200 px-3 py-1 rounded-full text-green-600 font-bold">FREE</span>
          ) : (
            <span className="text-xl font-bold bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">
              {template.cost} coins
            </span>
          )}
        </div>

        {/* Action Button */}
        <button
          disabled={isPurchased}
          onClick={() => addToCart(template)}
          className={`w-full py-2.5 px-4 rounded-lg font-bold text-sm transition-colors duration-300
            ${isPurchased
              ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white cursor-not-allowed"
              : isFree
              ? "bg-gradient-to-r from-gray-700 to-gray-800 text-yellow-300 border-2 border-yellow-400/30 hover:bg-gray-900 hover:text-yellow-400"
              : "bg-gradient-to-r from-yellow-400 to-amber-500 text-white hover:from-yellow-500 hover:to-amber-600"
            }`}
        >
          {isPurchased ? (
            <>
              <Check className="w-4 h-4 inline" /> OWNED
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4 inline" /> {isFree ? "GET FREE" : "ADD TO CART"}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
