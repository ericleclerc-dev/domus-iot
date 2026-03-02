import Link from 'next/link';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

interface QuickLinkCardProps {
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconBgClass?: string;
  iconColorClass?: string;
}

export function QuickLinkCard({
  href,
  title,
  description,
  icon,
  iconBgClass = 'bg-text-muted/5',
  iconColorClass = 'text-text-main',
}: QuickLinkCardProps) {
  return (
    <Link
      href={href}
      className="group bg-surface rounded-card border-text-muted/10 hover:border-text-muted/20 flex flex-1 items-center justify-between border p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] transition-all"
    >
      <div className="flex items-center gap-4">
        <div
          className={`${iconBgClass} group-hover:bg-background rounded-2xl p-3 transition-colors`}
        >
          <div className={`${iconColorClass} h-6 w-6`}>{icon}</div>
        </div>
        <div>
          <h3 className="text-text-main text-lg font-medium">{title}</h3>
          <p className="text-text-muted text-sm">{description}</p>
        </div>
      </div>
      <ChevronRightIcon className="text-text-muted group-hover:text-text-main h-5 w-5 transition-all group-hover:translate-x-1" />
    </Link>
  );
}
