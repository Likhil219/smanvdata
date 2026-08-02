import React from 'react';

interface SkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}

export function Skeleton({ className = '', style }: SkeletonProps) {
  return (
    <div
      style={style}
      className={`animate-pulse rounded-lg bg-slate-200/80 dark:bg-slate-700/60 relative overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 dark:via-white/10 to-transparent animate-[shimmer_1.8s_infinite]" />
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-soft flex flex-col gap-4">
      {/* Aspect Ratio Image Skeleton */}
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-slate-100">
        <Skeleton className="h-full w-full" />
        <Skeleton className="absolute left-4 top-4 h-6 w-20 rounded-full" />
      </div>

      {/* Content Skeleton */}
      <div className="flex flex-col gap-2.5 p-1">
        <Skeleton className="h-6 w-3/4 rounded-md" />
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-2/3 rounded-md" />
      </div>
    </div>
  );
}

export function IndustrySkeleton() {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white pl-1.5 pr-6 py-1.5 shadow-sm">
      <Skeleton className="h-10 w-10 rounded-full shrink-0" />
      <Skeleton className="h-4 w-24 rounded-md" />
    </div>
  );
}

export function SectionSkeleton({ cards = 3 }: { cards?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: cards }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}
