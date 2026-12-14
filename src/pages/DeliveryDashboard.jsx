import { useEffect, useState } from 'react';
import {
  acceptOrder,
  getOrders,
  markOutForDelivery,
  markPhotoProofReceived,
  refuseOrder,
} from '../api/auth';

const statusLabels = {
  PENDING_PAYMENT: 'Pending payment',
  PAID_HELD: 'Paid - buyer protection active',
  PHOTO_PROOF_RECEIVED: 'Photo proof received',
  OUT_FOR_DELIVERY: 'Out for delivery',
  ACCEPTED: 'Accepted',
  REFUSED: 'Refused',
  REFUNDED: 'Refunded',
  SELLER_PAID: 'Seller paid',
};

export default function DeliveryDashboard() {
  const [orders, setOrders] = useState([]);
  const [photoUrls, setPhotoUrls] = useState({});
  const [busyOrderId, setBusyOrderId] = useState('');
  const [error, setError] = useState('');

  const refresh = async () => {
    try {
      const data = await getOrders();
      setOrders(Array.isArray(data) ? data : []);
      setError('');
    } catch (requestError) {
      setError(requestError.message || 'Unable to load orders.');
    }
  };

  useEffect(() => {
    let active = true;
    getOrders()
      .then((data) => {
        if (active) {
          setOrders(Array.isArray(data) ? data : []);
          setError('');
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || 'Unable to load orders.');
      });
    return () => {
      active = false;
    };
  }, []);

  const runAction = async (order, action, confirmation) => {
    if (!window.confirm(confirmation)) return;
    setBusyOrderId(order.id);
    setError('');
    try {
      await action();
      await refresh();
    } catch (requestError) {
      setError(requestError.message || 'Unable to update this order.');
    } finally {
      setBusyOrderId('');
    }
  };

  const photoProof = (order) => {
    const photoUrl = photoUrls[order.id]?.trim();
    if (!photoUrl) {
      setError('Add the exact-item photo URL before marking photo proof received.');
      return;
    }
    runAction(
      order,
      () => markPhotoProofReceived(order.id, photoUrl),
      'Confirm that the exact-item photo proof has been received?'
    );
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold">Admin / delivery actions</h1>
        <p className="mt-2 text-sm text-slate-600">
          The seller is paid only on acceptance. A refusal refunds the buyer in full.
        </p>
        {error && (
          <p role="alert" className="mt-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {error}
          </p>
        )}
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-bold">Order #{String(order.id).slice(-8).toUpperCase()}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {statusLabels[order.status] || order.status}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">
                  {order.status}
                </span>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                <label className="text-xs font-semibold text-slate-700">
                  Exact-item photo URL
                  <input
                    value={photoUrls[order.id] || ''}
                    onChange={(event) =>
                      setPhotoUrls((current) => ({
                        ...current,
                        [order.id]: event.target.value,
                      }))
                    }
                    placeholder="https://..."
                    className="mt-2 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
                  />
                </label>
                <div className="flex flex-wrap items-end gap-2">
                  <button
                    type="button"
                    disabled={busyOrderId === order.id || order.status !== 'PAID_HELD'}
                    onClick={() => photoProof(order)}
                    className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
                  >
                    Mark photo proof received
                  </button>
                  <button
                    type="button"
                    disabled={busyOrderId === order.id || order.status !== 'PHOTO_PROOF_RECEIVED'}
                    onClick={() =>
                      runAction(
                        order,
                        () => markOutForDelivery(order.id),
                        'Confirm that the order is out for local delivery?'
                      )
                    }
                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold disabled:opacity-50"
                  >
                    Mark out for delivery
                  </button>
                  <button
                    type="button"
                    disabled={busyOrderId === order.id || order.status !== 'OUT_FOR_DELIVERY'}
                    onClick={() =>
                      runAction(
                        order,
                        () => acceptOrder(order.id),
                        'Confirm buyer acceptance? This transfers the seller share.'
                      )
                    }
                    className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    disabled={busyOrderId === order.id || order.status !== 'OUT_FOR_DELIVERY'}
                    onClick={() =>
                      runAction(
                        order,
                        () => refuseOrder(order.id),
                        'Confirm buyer refusal? This refunds the buyer in full.'
                      )
                    }
                    className="rounded-lg bg-rose-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
                  >
                    Refuse
                  </button>
                </div>
              </div>
            </article>
          ))}
          {orders.length === 0 && (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              No orders found.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
