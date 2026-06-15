import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProjectDetailLoading() {
  return (
    <div className="w-full bg-background">
      {/* Hero image skeleton */}
      <Skeleton className="w-full h-[55vh] md:h-[70vh] min-h-[400px] rounded-none" />

      <div className="container mx-auto px-6 md:px-10 pb-24">
        {/* Back link */}
        <div className="py-7 border-b border-border mb-10">
          <Skeleton className="h-3 w-20 rounded-none" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 md:gap-20">
          {/* Main */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <Skeleton className="h-12 w-3/4 rounded-none" />
              <Skeleton className="h-12 w-1/2 rounded-none" />
            </div>
            <div className="border-t border-border pt-8 space-y-3">
              <Skeleton className="h-3 w-32 rounded-none" />
              <Skeleton className="h-4 w-full rounded-none" />
              <Skeleton className="h-4 w-full rounded-none" />
              <Skeleton className="h-4 w-5/6 rounded-none" />
              <Skeleton className="h-4 w-full rounded-none" />
              <Skeleton className="h-4 w-4/5 rounded-none" />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border border-border p-8 space-y-7">
              <Skeleton className="h-3 w-24 rounded-none" />
              <div className="flex items-start gap-4">
                <Skeleton className="w-8 h-8 rounded-none shrink-0" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-3 w-20 rounded-none" />
                  <Skeleton className="h-4 w-36 rounded-none" />
                </div>
              </div>
              <div className="border-t border-border" />
              <div className="flex items-start gap-4">
                <Skeleton className="w-8 h-8 rounded-none shrink-0" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-3 w-24 rounded-none" />
                  <Skeleton className="h-3 w-full rounded-none" />
                  <Skeleton className="h-3 w-5/6 rounded-none" />
                  <Skeleton className="h-3 w-4/5 rounded-none" />
                </div>
              </div>
            </div>
            <div className="border border-border p-8 space-y-4">
              <Skeleton className="h-6 w-40 rounded-none" />
              <Skeleton className="h-3 w-full rounded-none" />
              <Skeleton className="h-3 w-5/6 rounded-none" />
              <Skeleton className="h-12 w-full rounded-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
