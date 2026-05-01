import Link from "next/link";
import WalletConnect from "./WalletConnect";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            StellarCommerce
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link href="/shop" className="text-gray-600 hover:text-blue-600 transition">
              Shop
            </Link>
            <Link href="/orders" className="text-gray-600 hover:text-blue-600 transition">
              My Orders
            </Link>
            <Link href="/merchant" className="text-gray-600 hover:text-blue-600 transition">
              Merchant Dashboard
            </Link>
          </nav>
        </div>
        <WalletConnect />
      </div>
    </header>
  );
}
