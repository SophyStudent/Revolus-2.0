import React, { Suspense } from "react";
import { Studio1Intelligence } from "@/components/studios/Studio1Intelligence";

export default function StudiosPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0A0C10]" />}>
      <Studio1Intelligence />
    </Suspense>
  );
}
