import { useCountUp } from '../../hooks/useCountUp';
import { useInView } from '../../hooks/useInView';

interface StatCardProps {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  description?: string;
  className?: string;
}

export default function StatCard({ label, value, suffix = '', prefix = '', description, className = '' }: StatCardProps) {
  const [ref, inView] = useInView(0.3);
  const count = useCountUp(value, 2000, inView);

  return (
    <div
      ref={ref}
      className={`glass rounded-xl p-6 border border-white/5 hover:border-[#00b4d8]/20 transition-all duration-300 group ${className}`}
    >
      <div className="text-3xl md:text-4xl font-bold tracking-tight text-white group-hover:text-[#00b4d8] transition-colors duration-300">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className="mt-1 text-xs tracking-[0.15em] uppercase text-white/40 font-medium">
        {label}
      </div>
      {description && (
        <div className="mt-2 text-xs text-white/25">{description}</div>
      )}
    </div>
  );
}
