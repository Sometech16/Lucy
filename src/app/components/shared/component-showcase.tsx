
"use client";

import { ErrorState } from "../feedback/error-state";



export function ComponentShowcase() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">
        Error States
      </h2>

      <div className="grid gap-4 rounded-xl border border-border bg-white p-6 md:grid-cols-2">

        <ErrorState
          title="Unable to load students"
          description="Something went wrong while retrieving student information."
          onRetry={() => {
            console.log("Retry loading students");
          }}
        />

        <ErrorState
          title="Connection failed"
          description="Please check your internet connection."
        />

      </div>
    </section>
  );
}
