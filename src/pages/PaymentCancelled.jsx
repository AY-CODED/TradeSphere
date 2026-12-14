import { Link } from 'react-router-dom';

export default function PaymentCancelled() {
  return (
    <main className="grid min-h-[70vh] place-items-center bg-[#f6f8fc] px-4 py-16 text-center">
      <div className="max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">
          Payment cancelled. Your order was not placed.
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          You can return to your cart and try Stripe Checkout again.
        </p>
        <Link
          to="/cart"
          className="mt-6 inline-flex rounded-lg bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800"
        >
          Back to cart
        </Link>
      </div>
    </main>
  );
}
