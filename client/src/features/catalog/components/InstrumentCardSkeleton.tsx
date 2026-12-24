import { Skeleton } from '@/shared/components/ui/Skeleton';

export const InstrumentCardSkeleton = () => (
  <li aria-hidden="true" className="flex flex-col overflow-clip rounded-sm border border-ink/10">
    <Skeleton className="aspect-square rounded-none" />
    <div className="flex flex-col gap-3 p-4">
      <Skeleton className="h-3 w-16" />
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-6 w-28" />
      <Skeleton className="h-11 w-full" />
    </div>
  </li>
);
