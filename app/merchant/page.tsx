"use client";

import { useState } from "react";
import OrderList from "@/components/merchant/OrderList";
import type { Order } from "@/types";

// Mock data - replace with API calls
const MOCK_ORDERS: Order[] = [
  {
    id: "1",
    orderId: 1n,
    products: [
      {
        id: "1",
        name: "Organic Apples",
        description: "",
        price: 5.99,
        category: "grocery",
        quantity: 2,
      },
    ],
    total: 11.98,
    status: "Pending",
    createdAt: new Date(),
    timeout: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  },
];

export default function MerchantPage() {
  const [orders] = useState<Order[]>(MOCK_ORDERS);

  async function handleRelease(orderId: bigint) {
    console.log("Releasing payment for order:", orderId);
    // TODO: Implement release logic with SDK
  }

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "Pending").length,
    released: orders.filter((o) => o.status === "Released").length,
    revenue: orders
      .filter((o) => o.status === "Released")
      .reduce((sum, o) => sum + o.total, 0),
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Merchant Dashboard</h1>

      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <StatCard label="Total Orders" value={stats.total} />
        <StatCard label="Pending" value={stats.pending} color="yellow" />
        <StatCard label="Released" value={stats.released} color="green" />
        <StatCard
          label="Revenue"
          value={`$${stats.revenue.toFixed(2)}`}
          color="blue"
        />
      </div>

      <div className="bg-white rounded-lg border p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
        <OrderList orders={orders} onRelease={handleRelease} />
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  color = "gray",
}: {
  label: string;
  value: string | number;
  color?: "gray" | "yellow" | "green" | "blue";
}) {
  const colors = {
    gray: "bg-gray-100 text-gray-800",
    yellow: "bg-yellow-100 text-yellow-800",
    green: "bg-green-100 text-green-800",
    blue: "bg-blue-100 text-blue-800",
  };

  return (
    <div className={`p-6 rounded-lg ${colors[color]}`}>
      <div className="text-sm font-medium mb-1">{label}</div>
      <div className="text-3xl font-bold">{value}</div>
    </div>
  );
}
