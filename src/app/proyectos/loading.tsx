import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProjectsLoading() {
  return (
    <div className="w-full">
      {/* Dark header skeleton */}
      <div className="bg-foreground" style={{ paddingTop: '5rem', paddingBottom: '3rem' }}>
        <div className="container mx-auto px-6 md:px-10 space-y-4">
          <Skeleton className="h-3 w-28 rounded-none bg-background/15" />
          <Skeleton className="h-10 w-72 rounded-none bg-background/15" />
          <Skeleton className="h-10 w-52 rounded-none bg-background/15" />
        </div>
      </div>

      <section className="py-10 md:py-14 bg-background">
        <div className="container mx-auto px-6 md:px-10">
          {/* Featured project skeleton */}
          <Skeleton className="aspect-[16/8] w-full rounded-none mb-5" />
          <div className="flex justify-between gap-6 mb-8">
            <div className="space-y-2 flex-1">
              <Skeleton className="h-6 w-64 rounded-none" />
              <Skeleton className="h-4 w-full max-w-md rounded-none" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-5 w-20 rounded-none" />
              <Skeleton className="h-5 w-24 rounded-none" />
            </div>
          </div>

          <div className="border-t border-border mb-8" />

          {/* Grid skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[4/3] w-full rounded-none" />
                <Skeleton className="h-3 w-20 rounded-none" />
                <Skeleton className="h-5 w-40 rounded-none" />
                <Skeleton className="h-3 w-full rounded-none" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
