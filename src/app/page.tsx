"use client";

import {
  Button,
  Alert,
  Loading,
  EmptyState,
} from "@/components/ui";

export default function Home() {
  return (
    <main className="min-h-screen bg-surface px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-12">

        {/* Page Header */}
        <header className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
            Welcome to Lucy
          </h1>
          <p className="text-text-secondary">
            Shared UI components and design system showcase.
          </p>
        </header>

        {/* BUTTONS */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Buttons
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Different button variants, sizes, and states.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-white p-6 space-y-6">

            <div className="flex flex-wrap items-center gap-3">
              <Button>Save Changes</Button>

              <Button variant="secondary">
                Cancel
              </Button>

              <Button variant="tertiary">
                Learn More
              </Button>

              <Button variant="destructive" size="sm">
                Delete
              </Button>
            </div>

            <div className="border-t border-border pt-5">
              <h3 className="mb-4 text-sm font-semibold text-foreground">
                Button Sizes
              </h3>

              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>

            <div className="border-t border-border pt-5">
              <h3 className="mb-4 text-sm font-semibold text-foreground">
                Button States
              </h3>

              <div className="flex flex-wrap items-center gap-3">
                <Button loading>Saving...</Button>

                <Button disabled>
                  Disabled
                </Button>

                <Button variant="secondary">
                  Export Students
                </Button>
              </div>
            </div>

          </div>
        </section>

        {/* ALERTS */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Alerts
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Feedback messages for different situations.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">

            <Alert
              variant="success"
              title="Success!"
              description="Student has been registered successfully."
            />

            <Alert
              variant="info"
              title="Information"
              description="Your school profile is currently being updated."
            />

            <Alert
              variant="warning"
              title="Attention required"
              description="Some student information is still missing."
            />

            <Alert
              variant="error"
              title="Something went wrong"
              description="Unable to save student information. Please try again."
            />

            <Alert
              variant="info"
              description="Your changes have not been saved yet."
            />

            <Alert
              variant="success"
              title="Changes saved"
              description="Your school settings have been updated."
              dismissible
              onDismiss={() => console.log("Alert dismissed")}
            />

          </div>
        </section>

        {/* LOADING */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Loading States
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Loading indicators for different situations.
            </p>
          </div>

          <div className="space-y-6 rounded-xl border border-border bg-white p-6">

            <div>
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                Spinners
              </h3>

              <div className="flex flex-wrap items-center gap-8">
                <Loading variant="spinner" size="sm" />
                <Loading variant="spinner" size="md" />
                <Loading variant="spinner" size="lg" />

                <Loading
                  variant="spinner"
                  size="md"
                  text="Loading students..."
                />
              </div>
            </div>

            <div className="border-t border-border pt-5">
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                Skeleton
              </h3>

              <Loading
                variant="skeleton"
                skeletonLines={5}
              />
            </div>

            <div className="border-t border-border pt-5">
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                Progress
              </h3>

              <div className="space-y-5">
                <Loading
                  variant="progress"
                  progress={65}
                  text="Uploading files"
                />

                <Loading
                  variant="progress"
                  indeterminate
                  text="Processing your request..."
                />
              </div>
            </div>

            <div className="border-t border-border pt-5">
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                Inline Loading
              </h3>

              <Loading
                variant="inline"
                size="sm"
                text="Saving..."
              />
            </div>

          </div>
        </section>

        {/* EMPTY STATES */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Empty States
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Messages displayed when content is unavailable.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {/* No Data */}
            <div className="rounded-xl border border-border bg-white">
              <EmptyState
                variant="no-data"
                size="md"
                title="No students found"
                description="There are currently no students registered in this class."
              />
            </div>

            {/* No Results */}
            <div className="rounded-xl border border-border bg-white">
              <EmptyState
                variant="no-results"
                size="sm"
                primaryAction={{
                  label: "Clear filters",
                  onClick: () => console.log("Clear filters"),
                }}
              />
            </div>

            {/* First Time */}
            <div className="rounded-xl border border-border bg-white">
              <EmptyState
                variant="first-time"
                size="lg"
                title="Add your first student"
                description="Start building your student directory by adding your first student."
                primaryAction={{
                  label: "Add student",
                  onClick: () => console.log("Add student"),
                }}
                helpText="You can update student information at any time."
              />
            </div>

            {/* Error */}
            <div className="rounded-xl border border-border bg-white">
              <EmptyState
                variant="error"
                title="Unable to load students"
                description="Something went wrong while retrieving student information."
                primaryAction={{
                  label: "Try again",
                  onClick: () => console.log("Retry"),
                }}
              />
            </div>

            {/* No Connection */}
            <div className="rounded-xl border border-border bg-white">
              <EmptyState
                variant="no-connection"
                size="md"
                primaryAction={{
                  label: "Try again",
                  onClick: () => console.log("Retry"),
                }}
              />
            </div>

            {/* Permission */}
            <div className="rounded-xl border border-border bg-white">
              <EmptyState
                variant="permission"
                title="You don't have access"
                description="Contact your school administrator if you believe you should have access."
                secondaryAction={{
                  label: "Go to dashboard",
                  href: "/dashboard",
                }}
              />
            </div>

            {/* Custom Illustration */}
            <div className="rounded-xl border border-border bg-white md:col-span-2">
              <EmptyState
                variant="no-data"
                title="No announcements yet"
                description="School announcements will appear here."
                illustration={
                  <img
                    src="/images/empty-announcements.svg"
                    alt=""
                    className="h-32 w-32 object-contain"
                  />
                }
              />
            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-border pt-6 text-center">
          <p className="text-sm text-text-secondary">
            Lucy UI Components · SoMe Tech
          </p>
        </footer>

      </div>
    </main>
  );
}