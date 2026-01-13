import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ mock?: string; session_id?: string }>;
}) {
  const { mock } = await searchParams;
  const isMock = mock === "true";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl text-center border border-gray-100">
        <div className="flex justify-center mb-6">
          <div className="rounded-full bg-green-100 p-3">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
        <p className="text-gray-500 mb-8">
          {isMock
            ? "Thank you for testing the demo flow. No real payment was processed."
            : "Thank you for your purchase. You will receive an email shortly."}
        </p>

        <div className="space-y-3">
          <Link
            href="/"
            className="block w-full bg-black text-white font-medium py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 group"
          >
            Continue Shopping
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 text-sm text-gray-400">
          Order ID: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
        </div>
      </div>
    </div>
  );
}
