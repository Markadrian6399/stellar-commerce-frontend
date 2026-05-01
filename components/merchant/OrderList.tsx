"use client";

import type { Order } from "@/types";
import { formatUsdc, usdcToStroops } from "@/lib/stellar";

interface OrderListProps {
  orders: Order[];
  onRelease?: (orderId: bigint) => void;
}

export default function OrderList({ orders, onRelease }: OrderListProps) {
  if (orders.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No orders yet
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order.id} className="border rounded-lg p-6 bg-white">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-semibold text-lg">Order #{order.orderId.toString()}</h3>
              <p className="text-sm text-gray-500">
                {order.createdAt.toLocaleDateString()}
              </p>
            </div>
            <StatusBadge status={order.status} />
          </div>

          <div className="space-y-2 mb-4">
            {order.products.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span className="font-medium">
                  {formatUsdc(usdcToStroops(item.price * item.quantity))} USDC
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <span className="font-bold text-lg">
              Total: {formatUsdc(usdcToStroops(order.total))} USDC
            </span>
            {order.status === "Pending" && onRelease && (
              <button
                onClick={() => onRelease(order.orderId)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
              >
                Release Payment
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: Order["status"] }) {
  const colors = {
    Pending: "bg-yellow-100 text-yellow-800",
    Released: "bg-green-100 text-green-800",
    Refunded: "bg-red-100 text-red-800",
    Disputed: "bg-orange-100 text-orange-800",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${colors[status]}`}>
      {status}
    </span>
  );
}
