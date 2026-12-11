import type { ReactNode } from 'react';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
import TrendingDownOutlinedIcon from '@mui/icons-material/TrendingDownOutlined';

interface StatCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  percentage: number;
  isPositive: boolean;
}

function StatCard({
  title,
  value,
  icon,
  percentage,
  isPositive,
}: StatCardProps) {
  return (
    <div className="cursor-pointer rounded-xl border border-border bg-surface p-5 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-text-secondary">{title}</p>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-primary">
          {icon}
        </div>
      </div>
      <p className="mt-4 text-2xl font-bold text-text-primary">{value}</p>
      <div className="mt-2 flex items-center gap-1 text-xs">
        {isPositive ? (
          <TrendingUpOutlinedIcon className="text-green-600" fontSize="small" />
        ) : (
          <TrendingDownOutlinedIcon className="text-red-600" fontSize="small" />
        )}
        <span
          className={
            isPositive
              ? 'font-semibold text-green-600'
              : 'font-semibold text-red-600'
          }
        >
          {isPositive ? '+' : '-'}
          {percentage}%
        </span>
        <span className="text-text-secondary">em relação ao mês anterior</span>
      </div>
    </div>
  );
}

export default StatCard;
