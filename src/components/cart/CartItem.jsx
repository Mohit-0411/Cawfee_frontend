import Button from "../UI/Button";

export default function CartItem({ item, onUpdateQty, onRemove }) {
  return (
    <div className="flex items-center gap-3.5 rounded-xl border border-stone-200 bg-white p-3 shadow-xs transition hover:border-stone-300">
      <img
        src={item.image}
        alt={item.title}
        className="h-16 w-16 shrink-0 rounded-lg object-cover"
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate text-sm font-semibold text-gray-900">
            {item.title}
          </h3>
          <span className="shrink-0 text-sm font-bold text-gray-900">
            ${(item.price * item.qty).toFixed(2)}
          </span>
        </div>

        <p className="text-xs text-gray-400">
          ${item.price.toFixed(2)} each
        </p>

        <div className="mt-2.5 flex items-center justify-between">
          <div className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-50 p-0.5">
            <Button
              type="button"
              onClick={() => onUpdateQty(item.id, -1)}
              aria-label={`Decrease ${item.title} quantity`}
              className="flex h-7 w-7 items-center justify-center rounded-md text-sm font-semibold text-gray-700 transition hover:bg-white hover:shadow-xs active:scale-95"
            >
              -
            </Button>
            <span className="min-w-7 text-center text-xs font-bold text-gray-900">
              {item.qty}
            </span>
            <Button
              type="button"
              onClick={() => onUpdateQty(item.id, 1)}
              aria-label={`Increase ${item.title} quantity`}
              className="flex h-7 w-7 items-center justify-center rounded-md text-sm font-semibold text-gray-700 transition hover:bg-white hover:shadow-xs active:scale-95"
            >
              +
            </Button>
          </div>

          <Button
            type="button"
            onClick={() => onRemove(item.id)}
            className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-gray-900 transition hover:bg-rose-100 active:scale-95"
          >
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
}