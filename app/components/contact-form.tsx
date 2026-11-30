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
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? params.get("model") ?? params.get("order");
    const subject = params.get("subject");
    if (item) {
      setProjectType((current) => current || item);
      setMessage((current) =>
        current || `I would like to discuss the ${item} service.`
      );
    } else if (subject) {
      setMessage((current) => current || `Subject: ${subject}`);
    }
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!message.trim()) nextErrors.message = "Please tell us about your project.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setSubmitted(true);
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
              <div>
                <Label htmlFor="inquiry-name">Name</Label>
                <Input
                  id="inquiry-name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  aria-invalid={Boolean(errors.name)}
                  className="mt-2 focus-visible:ring-2"
                />
                {errors.name ? (
                  <p className="mt-1.5 font-sans text-xs text-[#b4761e]">{errors.name}</p>
                ) : null}
              </div>

              <div>
                <Label htmlFor="inquiry-organization">Organization</Label>
                <Input
                  id="inquiry-organization"
                  name="organization"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="mt-2 focus-visible:ring-2"
                />
              </div>

              <div>
                <Label htmlFor="inquiry-project-type">Project Type</Label>
                <select
                  id="inquiry-project-type"
                  name="projectType"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="mt-2 h-10 w-full rounded-md border border-[#d8d3ca] bg-white px-3 font-sans text-sm text-ink focus-visible:ring-2 focus-visible:outline-none"
                >
                  <option value="">Select a project type</option>
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="inquiry-message">Message</Label>
                <Textarea
                  id="inquiry-message"
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  aria-invalid={Boolean(errors.message)}
                  className="mt-2 focus-visible:ring-2"
                />
                {errors.message ? (
                  <p className="mt-1.5 font-sans text-xs text-[#b4761e]">{errors.message}</p>
                ) : null}
              </div>
            </div>

            <div>
              <Button
                type="submit"
                disabled={pending}
                className="w-full whitespace-nowrap bg-[#b4761e] text-white focus-visible:ring-2"
              >
                {pending ? "Sending..." : "Inquire About a Project"}
              </Button>
              <p aria-live="polite" className="mt-3 font-sans text-sm text-ink/70">
                {submitted ? "Thank you, your inquiry has been received." : ""}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
