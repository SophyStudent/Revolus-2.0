import React, { Suspense } from "react";
import { Studio3Execution } from "@/components/studios/Studio3Execution";

export default function ExecutionInboxPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0A0C10]" />}>
      <Studio3Execution />
    </Suspense>
  );
}
