import type { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string;
  icon: ReactNode;
}

function StatCard({ title, value, icon }: StatCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-text-secondary">{title}</p>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-primary">
          {icon}
        </div>
      </div>
      <p className="mt-4 text-2xl font-bold text-text-primary">{value}</p>
    </div>
  );
}

export default StatCard;
