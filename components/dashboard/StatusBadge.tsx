interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  const styles: Record<string, string> = {
    Negotiation:
      "bg-amber-100 text-amber-700",

    Approved:
      "bg-green-100 text-green-700",

    "Pending Invoice":
      "bg-red-100 text-red-700",

    Completed:
      "bg-blue-100 text-blue-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
        styles[status] ??
        "bg-neutral-100 text-neutral-700"
      }`}
    >
      {status}
    </span>
  );
}