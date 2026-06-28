import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: ReactNode;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-neutral-200 p-6 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="w-12 h-12 rounded-xl bg-neutral-100 flex items-center justify-center">
          {icon}
        </div>

        <span className="text-xs text-neutral-400 uppercase tracking-wide">
          Today
        </span>
      </div>

      <h3 className="mt-6 text-neutral-500 text-sm">
        {title}
      </h3>

      <h2 className="mt-2 text-4xl font-bold">
        {value}
      </h2>

      <p className="mt-2 text-sm text-neutral-500">
        {subtitle}
      </p>
    </div>
  );
}