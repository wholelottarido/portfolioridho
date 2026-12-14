import { personalInfo, socialLinks } from "@/lib/portfolio-data";
import { SectionFrame } from "@/components/ui/SectionFrame";
import { ExternalLink } from "@/components/ui/ExternalLink";

// Phone and WhatsApp are shown only while `showPublicPhone` is true (pending owner privacy review).
const showPhone = personalInfo.showPublicPhone && Boolean(personalInfo.phone);
const whatsappHref = `https://wa.me/62${personalInfo.phone.replace(/^0/, "")}`;

export function ContactSection() {
  const linkedIn = socialLinks.find((link) => link.label === "LinkedIn");
  const github = socialLinks.find((link) => link.label === "GitHub");

  return (
    <SectionFrame
      id="contact"
      title="Contact"
      lead="I am open to internship, full-time, freelance, and collaboration opportunities in full-stack development, AI engineering, frontend development, and AI-powered web systems."
    >
      <dl className="grid gap-x-8 gap-y-3 text-[0.9375rem] sm:grid-cols-[9rem_1fr]">
        <dt className="meta sm:pt-0.5">Email</dt>
        <dd>
          <a href={`mailto:${personalInfo.email}`} className="link">
            {personalInfo.email}
          </a>
        </dd>
        {showPhone ? (
          <>
            <dt className="meta sm:pt-0.5">Phone</dt>
            <dd className="flex flex-wrap gap-x-4 gap-y-1">
              <a href={`tel:${personalInfo.phone}`} className="link">
                {personalInfo.phone}
              </a>
              <ExternalLink href={whatsappHref}>WhatsApp</ExternalLink>
            </dd>
          </>
        ) : null}
        <dt className="meta sm:pt-0.5">Profiles</dt>
        <dd className="flex flex-wrap gap-x-4 gap-y-1">
          {linkedIn ? <ExternalLink href={linkedIn.href}>LinkedIn</ExternalLink> : null}
          {github ? <ExternalLink href={github.href}>GitHub</ExternalLink> : null}
        </dd>
        <dt className="meta sm:pt-0.5">Resume</dt>
        <dd>
          <a href={personalInfo.cvPath} download className="link">
            Download CV<span className="sr-only"> (PDF)</span>
          </a>
        </dd>
        <dt className="meta sm:pt-0.5">Location</dt>
        <dd>{personalInfo.location}</dd>
      </dl>
    </SectionFrame>
  );
}
