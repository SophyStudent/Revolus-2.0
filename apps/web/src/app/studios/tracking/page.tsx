import React, { Suspense } from "react";
import { Studio4Tracking } from "@/components/studios/Studio4Tracking";

export default function TrackingGeoPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0A0C10]" />}>
      <Studio4Tracking />
    </Suspense>
  );
}
