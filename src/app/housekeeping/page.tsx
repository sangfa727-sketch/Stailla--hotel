"use client";

import { EmptyState, PageHeader } from "@/components/ui";

export default function HousekeepingPage() {
  return (
    <>
      <PageHeader titleKey="housekeeping" />
      <EmptyState titleKey="housekeepingEmpty" />
    </>
  );
}
