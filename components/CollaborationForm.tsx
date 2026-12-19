"use client";

import { FormEvent, useState } from "react";
import { site } from "@/content/site";

const formEndpoint = `https://formsubmit.co/${site.contactEmail}`;
const publicSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pearlinglim.com";

export function CollaborationForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};
    if (!String(data.get("name") || "").trim()) next.name = "Please share your name.";
    if (!/^\S+@\S+\.\S+$/.test(String(data.get("email") || ""))) next.email = "Please enter a valid email address.";
    if (!String(data.get("project") || "").trim()) next.project = "Tell me what you are working on.";
    if (!String(data.get("whyMe") || "").trim()) next.whyMe = "Tell me why you reached out.";
    if (!String(data.get("collaboration") || "").trim()) next.collaboration = "Describe what collaboration looks like.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const subject = form.elements.namedItem("_subject");
    const replyTo = form.elements.namedItem("_replyto");
    if (subject instanceof HTMLInputElement) subject.value = `[Pearl's Cove Collaboration] ${String(data.get("name"))}`;
    if (replyTo instanceof HTMLInputElement) replyTo.value = String(data.get("email"));
    try {
      // Keep the form mounted while the browser posts to FormSubmit.
      // FormSubmit handles verification and redirects only after processing.
      HTMLFormElement.prototype.submit.call(form);
    } catch {
      setErrors({ submit: "The letter could not leave this page. Please try again or email me directly." });
    }
  }

  return <form className="collab-form" action={formEndpoint} method="POST" onSubmit={submit} noValidate>
    <input type="hidden" name="_subject" value="[Pearl's Cove Collaboration] New collaboration note" />
    <input type="hidden" name="_replyto" value="" />
    <input type="hidden" name="_template" value="table" />
    <input type="hidden" name="_next" value={`${publicSiteUrl}/thanks/`} />
    <p className="kicker">Collaboration Form</p>
    <h2>A thoughtful answer beats a quick one.</h2>
    <fieldset>
      <legend>About you</legend>
      <div className="form-pair">
        <label>Name<input name="name" autoComplete="name" aria-invalid={!!errors.name} required/>{errors.name && <span className="field-error">{errors.name}</span>}</label>
        <label>Email<input name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} required/>{errors.email && <span className="field-error">{errors.email}</span>}</label>
      </div>
      <label>Website / LinkedIn / GitHub <span className="optional-label">(optional)</span><input name="link" inputMode="url"/></label>
    </fieldset>
    <label>What are you working on?<textarea name="project" rows={5} aria-invalid={!!errors.project} placeholder="Tell me about the project, company, idea, or problem in a few paragraphs." required/>{errors.project && <span className="field-error">{errors.project}</span>}</label>
    <label>Why me?<textarea name="whyMe" rows={4} aria-invalid={!!errors.whyMe} placeholder="What made you think we'd work well together? If there's something specific I've made, written, or talked about that prompted you to reach out, mention it." required/>{errors.whyMe && <span className="field-error">{errors.whyMe}</span>}</label>
    <label>What does collaboration look like?<textarea name="collaboration" rows={5} aria-invalid={!!errors.collaboration} placeholder="Build a product, technical consulting, design or strategy, research, writing, speaking, or something else entirely." required/>{errors.collaboration && <span className="field-error">{errors.collaboration}</span>}</label>
    <fieldset>
      <legend>Scope</legend>
      <label>What&apos;s the expected timeline?<input name="timeline"/></label>
      <label>What level of commitment are you looking for?<select name="commitment" defaultValue=""><option value="">Choose one...</option><option>One conversation</option><option>A few hours</option><option>A short project</option><option>Ongoing collaboration</option></select></label>
    </fieldset>
    <label>Success<textarea name="success" rows={4} placeholder="If this goes well, what does success look like six months from now?"/></label>
    <label>Anything else?<textarea name="anythingElse" rows={4} placeholder="Anything I should know before I reply?"/></label>
    <button className="send-button" type="submit">Send it with the turtle <span aria-hidden="true">→</span></button>
    <p className="form-note">This sends your collaboration note to {site.contactEmail}. You’ll complete a verification step before returning to my website.</p>
    {errors.submit && <p className="field-error" role="alert">{errors.submit}</p>}
    <p className="form-note">If sending does not work, you can email <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> directly.</p>
  </form>;
}
