import { useCart } from "../context/contextcart";
import { ShoppingCart, Trash2, CreditCard, Package } from 'lucide-react';

export default function Cart() {
  const { cart, removeFromCart, checkout } = useCart();
  const totalCost = cart.reduce((sum, t) => sum + t.cost, 0);

  return (
    <aside className="w-80 bg-white shadow-xl border-l border-gray-200 flex flex-col h-full">
      {/* Cart Header */}
      <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-amber-50 to-amber-50/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-amber-600 to-amber-500 rounded-lg">
            <ShoppingCart className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Shopping Cart</h2>
            <p className="text-xs text-gray-600">{cart.length} {cart.length === 1 ? 'item' : 'items'}</p>
          </div>
        </div>
      </div>

      {/* Cart Content */}
      <div className="flex-1 overflow-y-auto p-3">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-8">
            <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-3 border border-amber-100">
              <Package className="w-8 h-8 text-amber-500" />
            </div>
            <h3 className="text-sm font-medium text-gray-800 mb-1">Your cart is empty</h3>
            <p className="text-xs text-gray-600 max-w-[200px]">
              Browse our subtitle templates and add them to your cart
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {cart.map((item) => (
              <div
                key={item.id}
                className="group bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md hover:border-amber-300/50 transition-all duration-300"
              >
                {/* Item Preview */}
                <div className="mb-2 h-14 bg-gradient-to-br from-gray-900 via-black to-gray-800 rounded-md flex items-center justify-center overflow-hidden relative border border-gray-700">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.2),transparent)] opacity-60"></div>
                  <div className="text-white text-xs italic opacity-90 group-hover:scale-105 transition-transform duration-300 relative z-10">
                    {item.preview || item.name}
                  </div>
                </div>

                {/* Item Details */}
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium text-gray-800 text-xs group-hover:text-amber-700 transition-colors">
                    {item.name}
                  </h4>
                  {item.cost === 0 ? (
                    <span className="text-gray-800 font-medium text-[10px] bg-amber-100 px-1.5 py-0.5 rounded-full border border-amber-200">
                      Free
                    </span>
                  ) : (
                    <div className="flex items-center gap-1 text-xs">
                      <span className="font-semibold text-amber-700">{item.cost}</span>
                      <span className="text-gray-600">coins</span>
                    </div>
                  )}
                </div>

                {/* Remove Button */}
                <button
                  className="w-full flex items-center justify-center gap-1.5 py-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-all duration-200 text-xs font-medium border border-transparent hover:border-red-100"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cart Footer */}
      {cart.length > 0 && (
        <div className="p-4 border-t border-gray-100 bg-gradient-to-r from-amber-50 to-amber-50/50">
          {/* Total */}
          <div className="flex justify-between items-center mb-3 p-2 bg-white rounded-lg border border-amber-200/50 shadow-sm">
            <span className="font-medium text-gray-800 text-sm">Total</span>
            <div className="flex items-center gap-1">
              <span className="text-lg font-bold bg-gradient-to-r from-amber-700 to-amber-600 bg-clip-text text-transparent">
                {totalCost}
              </span>
              <span className="text-xs text-gray-600">coins</span>
            </div>
          </div>

          {/* Checkout Button */}
          <button
            className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white py-2 px-4 rounded-lg font-medium text-sm transition-all duration-300 shadow hover:shadow-md flex items-center justify-center gap-1.5"
            onClick={checkout}
          >
            <CreditCard className="w-4 h-4" />
            Checkout
          </button>
        </div>
      )}
    </aside>
  );
}
