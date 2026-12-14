import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getOrderStatus } from '../api/auth';
import { useCart } from '../hooks/useCart';

const ACTIVE_PAYMENT_STATES = new Set([
  'PAID_HELD',
  'PHOTO_PROOF_RECEIVED',
  'OUT_FOR_DELIVERY',
  'ACCEPTED',
  'SELLER_PAID',
  'REFUSED',
  'REFUNDED',
]);

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const { clearCart } = useCart();
  const orderId = searchParams.get('order_id');
  const [status, setStatus] = useState(() => orderId ? 'polling' : 'missing');
  const processedRef = useRef(false);

  useEffect(() => {
    if (processedRef.current) return;
    processedRef.current = true;

    if (!orderId) {
      return;
    }

    let active = true;
    let attempts = 0;

    const poll = async () => {
      while (active && attempts < 30) {
        attempts += 1;
        try {
          const response = await getOrderStatus(orderId);
          if (ACTIVE_PAYMENT_STATES.has(response?.status)) {
            if (active) {
              setStatus('confirmed');
              clearCart();
            }
            return;
          }
        } catch {
          // Keep polling; a Stripe webhook may still be processing.
        }
        await new Promise((resolve) => setTimeout(resolve, 2000));
      }
      if (active) setStatus('pending');
    };

    poll();
    return () => {
      active = false;
    };
  }, [orderId, clearCart]);

  return (
    <main className="grid min-h-[70vh] place-items-center bg-[#f6f8fc] px-4 py-16 text-center">
      <div className="max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">
          Payment received. We will confirm your order shortly.
        </h1>
        {status === 'polling' && (
          <p className="mt-3 text-sm text-slate-500">
            We are checking the secure Stripe payment update.
          </p>
        )}
        {status === 'confirmed' && (
          <p className="mt-3 text-sm font-semibold text-emerald-700">
            Stripe confirmed the payment. Your order is now buyer protected.
          </p>
        )}
        {status === 'pending' && (
          <p className="mt-3 text-sm text-slate-500">
            Confirmation is still pending. Keep this page open or check your order later.
          </p>
        )}
        {status === 'missing' && (
          <p className="mt-3 text-sm text-rose-700">
            We could not find the order reference from Stripe Checkout.
          </p>
        )}
      </div>
    </main>
  );
}
