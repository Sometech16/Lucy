import { Input } from "./components/ui/input";
import { SuccessMessage } from "./components/feedback/success-message";
import { PageHeader } from "./components/shared/page-header";
import { ComponentShowcase } from "./components/shared/component-showcase";


export default function Home() {
  return (
   <>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">
          Page Header
        </h2>

        <div className="rounded-xl border border-border bg-white p-6">
          <PageHeader
            title="Students"
            description="Manage and monitor your students."
            breadcrumbs={[
              { label: "Dashboard", href: "/" },
              { label: "Students" },
            ]}
          />
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">
          Input Fields
        </h2>

        <div className="grid gap-6 rounded-xl border border-border bg-white p-6 md:grid-cols-2">

          <Input
            label="Student Name"
            placeholder="Enter student name"
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="example@email.com"
            helperText="Enter a valid email address."
          />

          <Input
            label="Required Field"
            placeholder="Enter information"
            required
          />

          <Input
            label="Input with Error"
            placeholder="Enter student name"
            error="Student name is required."
          />

          <Input
            label="Disabled Input"
            placeholder="Not editable"
            disabled
          />

        </div>
      </section>
      <section className="space-y-4">
          <ComponentShowcase />
      </section>
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Success Messages
          </h2>

          <div className="space-y-4 rounded-xl border border-border bg-white p-6">

          <SuccessMessage
            title="Student registered!"
            description="The student has been successfully added."
          />

          <SuccessMessage
            title="Attendance saved"
            description="Today's attendance records have been saved."
          />

          <SuccessMessage
            title="Changes updated"
            description="Your school settings have been updated successfully."
          />
       </div>
    </section>
   </>
  );
}
