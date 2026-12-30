"use client";

import { PageHeader, ReadonlyField, Section } from "@/components/ui";

export default function SettingsPage() {
  return (
    <>
      <PageHeader titleKey="settings" icon="settings" />
      <div className="grid gap-4 lg:grid-cols-2">
        <Section titleKey="hotelInfo" icon="door" index={0}>
          <ReadonlyField labelKey="hotelName" />
        </Section>
        <Section titleKey="roomTypesRates" icon="bed" index={1}>
          <ReadonlyField labelKey="roomTypesRates" />
        </Section>
        <Section titleKey="taxService" icon="receipt" index={2}>
          <ReadonlyField labelKey="taxService" />
        </Section>
        <Section titleKey="checkInOutTimes" icon="clock" index={3}>
          <div className="grid gap-4 sm:grid-cols-2">
            <ReadonlyField labelKey="checkInOutTimes" />
            <ReadonlyField labelKey="checkInOutTimes" />
          </div>
        </Section>
      </div>
    </>
  );
}
