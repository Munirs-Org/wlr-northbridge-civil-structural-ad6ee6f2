"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const PROJECT_TYPES = [
  "Mass-Timber Hybrid",
  "Seismic Retrofit",
  "Peer Review",
  "Bridge Inspection",
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [projectType, setProjectType] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? params.get("model") ?? params.get("order");
    const subject = params.get("subject");
    if (item) {
      setProjectType((current) => current || item);
      setMessage((current) =>
        current || `I would like to discuss a project related to: ${item}.`
      );
    }
    if (subject) {
      setMessage((current) => current || `Subject: ${subject}.`);
    }
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!message.trim()) nextErrors.message = "Please tell us a little about the project.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setConfirmed(true);
    }, 600);
  }

  return (
    <section
      id="inquiry-form"
      aria-labelledby="inquiry-form-heading"
      className="scroll-mt-24 bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-6 max-w-xl">
          <div>
            <p className="font-sans text-xs font-medium uppercase tracking-widest text-ink/50">
              Project Inquiry
            </p>
            <h2
              id="inquiry-form-heading"
              className="mt-3 font-display text-2xl md:text-3xl text-ink"
            >
              Tell us about your project
            </h2>
            <p className="mt-3 font-sans text-sm text-ink/70">
              Share a few details and the right principal engineer will follow up.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-6">
            <div className="grid grid-cols-1 gap-6">
              <div className="grid gap-2">
                <Label htmlFor="inquiry-name">Name</Label>
                <Input
                  id="inquiry-name"
                  name="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  className="focus-visible:ring-2"
                />
                {errors.name ? (
                  <p className="font-sans text-xs text-primary">{errors.name}</p>
                ) : null}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="inquiry-organization">Organization</Label>
                <Input
                  id="inquiry-organization"
                  name="organization"
                  value={organization}
                  onChange={(event) => setOrganization(event.target.value)}
                  autoComplete="organization"
                  className="focus-visible:ring-2"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="inquiry-project-type">Project Type</Label>
                <select
                  id="inquiry-project-type"
                  name="projectType"
                  value={projectType}
                  onChange={(event) => setProjectType(event.target.value)}
                  className="h-10 w-full rounded-md border border-border bg-surface px-3 font-sans text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Select a project type</option>
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="inquiry-message">Message</Label>
                <Textarea
                  id="inquiry-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  className="focus-visible:ring-2"
                />
                {errors.message ? (
                  <p className="font-sans text-xs text-primary">{errors.message}</p>
                ) : null}
              </div>
            </div>

            <div>
              <Button type="submit" disabled={pending} className="focus-visible:ring-2">
                {pending ? "Sending..." : "Inquire About a Project"}
              </Button>
              <p aria-live="polite" className="mt-3 font-sans text-sm text-ink/70">
                {confirmed ? "Thank you, your inquiry has been received." : ""}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
