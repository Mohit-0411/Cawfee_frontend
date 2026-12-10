import Button from "../UI/Button";
import { useCart } from "../cart/CartContext";
import CartItem from "../cart/CartItem";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQty, removeItem, clearCart, subtotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b pb-4">
          <h2 className="text-lg font-bold text-gray-900">Your Cart</h2>
          <Button
            type="button"
            onClick={() => setIsOpen(false)}
            className="rounded-lg px-2 p-8 py-1  text-black bg-stone-100 hover:bg-gray-200"
          >
        X 
          </Button>
        </div>

        <div className="my-4 flex-1 space-y-4 overflow-y-auto">
          {items.length === 0 ? (
            <p className="py-12 text-center text-sm text-gray-500">Your cart is empty.</p>
          ) : (
            items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQty={updateQty}
                onRemove={removeItem}
              />
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t pt-4">
            <div className="mb-3 flex items-center justify-between text-base font-bold">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                onClick={clearCart}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Clear
              </Button>
              <Button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex-1 rounded-lg bg-amber-800 px-4 py-2 text-sm font-medium text-white hover:bg-amber-950"
              >
                Checkout
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}