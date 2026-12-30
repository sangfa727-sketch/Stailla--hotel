"use client";

import { PageHeader, ReadonlyField, Section } from "@/components/ui";

export default function SettingsPage() {
  return (
    <>
      <PageHeader titleKey="settings" />
      <div className="space-y-4">
        <Section titleKey="hotelInfo">
          <ReadonlyField labelKey="hotelName" />
        </Section>
        <Section titleKey="roomTypesRates">
          <ReadonlyField labelKey="roomTypesRates" />
        </Section>
        <Section titleKey="taxService">
          <ReadonlyField labelKey="taxService" />
        </Section>
        <Section titleKey="checkInOutTimes">
          <div className="grid gap-4 sm:grid-cols-2">
            <ReadonlyField labelKey="checkInOutTimes" />
            <ReadonlyField labelKey="checkInOutTimes" />
          </div>
        </Section>
      </div>
    </>
  );
}
