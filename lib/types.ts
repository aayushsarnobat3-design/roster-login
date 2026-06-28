export type BadgeVariant = "green" | "indigo" | "amber";

export interface FloatCardData {
  id: string;
  label: string;
  title?: string;
  value?: string;
  sub?: string;
  body?: string;
  badge: string;
  badgeVariant: BadgeVariant;
  style: React.CSSProperties;
  rotation: number;
}

export interface LifecycleStep {
  id: string;
  label: string;
}
