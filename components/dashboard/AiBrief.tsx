import {
  Brain,
  CheckCircle2,
  AlertTriangle,
  Receipt,
  CreditCard,
} from "lucide-react";

export default function AIBrief() {
  return (
    <div className="bg-white border border-neutral-200 rounded-3xl p-8 shadow-sm mb-10">

      <div className="flex items-center justify-between mb-8">

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-white flex items-center justify-center">

            <Brain size={22} />

          </div>

          <div>

            <h2 className="text-2xl font-semibold">
              AI Morning Brief
            </h2>

            <p className="text-neutral-500 text-sm">
              Updated just now
            </p>

          </div>

        </div>

      </div>

      <div className="space-y-6">

        <p className="text-neutral-700 leading-8 text-lg">
          Good morning, <span className="font-semibold">Shardul</span>.
          Here's everything your agency needs today.
        </p>

        <div className="space-y-5">

          <div className="flex gap-4">
            <CheckCircle2 className="text-green-600 mt-1" size={22} />

            <div>
              <p className="font-medium">
                boAt approved Rahul Sharma.
              </p>

              <p className="text-neutral-500">
                Final value: ₹85,000
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <AlertTriangle className="text-amber-500 mt-1" size={22} />

            <div>
              <p className="font-medium">
                Noise sent a counter-offer.
              </p>

              <p className="text-neutral-500">
                TechBurn Campaign
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Receipt className="text-blue-600 mt-1" size={22} />

            <div>
              <p className="font-medium">
                Two invoices uploaded.
              </p>

              <p className="text-neutral-500">
                CreatorVerse Media
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <CreditCard className="text-purple-600 mt-1" size={22} />

            <div>
              <p className="font-medium">
                Samsung payment expected tomorrow.
              </p>

              <p className="text-neutral-500">
                Finance is tracking this automatically.
              </p>
            </div>
          </div>

        </div>

        <div className="border-t pt-6">

          <p className="font-semibold text-neutral-900">
            3 items require your attention today.
          </p>

        </div>

      </div>

    </div>
  );
}