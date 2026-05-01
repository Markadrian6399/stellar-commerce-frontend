import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900">
            Accept Crypto Payments with Confidence
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            StellarCommerce provides a non-custodial escrow system for merchants
            to accept USDC payments on Stellar. Protect both buyers and sellers
            with smart contract-based escrow.
          </p>

          <div className="flex gap-4 justify-center mb-16">
            <Link
              href="/shop"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-lg font-medium"
            >
              Start Shopping
            </Link>
            <Link
              href="/merchant"
              className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition text-lg font-medium"
            >
              Merchant Dashboard
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <FeatureCard
              icon="🔒"
              title="Non-Custodial"
              description="Funds are held in a smart contract, not by a third party"
            />
            <FeatureCard
              icon="⚡"
              title="Fast Settlement"
              description="Instant payment release when buyer confirms delivery"
            />
            <FeatureCard
              icon="🛡️"
              title="Dispute Protection"
              description="Buyers can request refunds before timeout expires"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="p-6 bg-white rounded-lg border hover:shadow-lg transition">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
