import { FileText, Github, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { personalInfo, socialLinks } from "@/lib/portfolio-data";
import { SectionFrame } from "@/components/ui/SectionFrame";
import { LinkTile } from "@/components/ui/LinkTile";

// Phone and WhatsApp are shown only while `showPublicPhone` is true (pending owner privacy review).
const showPhone = personalInfo.showPublicPhone && Boolean(personalInfo.phone);
const whatsappHref = `https://wa.me/62${personalInfo.phone.replace(/^0/, "")}`;
const icon = { size: 18, strokeWidth: 1.75, "aria-hidden": true } as const;

export function ContactSection() {
  const linkedIn = socialLinks.find((link) => link.label === "LinkedIn");
  const github = socialLinks.find((link) => link.label === "GitHub");

  const tiles = [
    { href: `mailto:${personalInfo.email}`, icon: <Mail {...icon} />, name: "Email", detail: personalInfo.email },
    ...(showPhone
      ? [
          { href: `tel:${personalInfo.phone}`, icon: <Phone {...icon} />, name: "Phone", detail: personalInfo.phone },
          { href: whatsappHref, icon: <MessageCircle {...icon} />, name: "WhatsApp", detail: personalInfo.phone }
        ]
      : []),
    ...(linkedIn ? [{ href: linkedIn.href, icon: <Linkedin {...icon} />, name: "LinkedIn", detail: "in/ridhomuhammaddafi" }] : []),
    ...(github ? [{ href: github.href, icon: <Github {...icon} />, name: "GitHub", detail: "@wholelottarido" }] : []),
    { href: personalInfo.cvPath, icon: <FileText {...icon} />, name: "Download CV", detail: "PDF", download: true }
  ];

  return (
    <SectionFrame
      id="contact"
      title="Contact"
      lead="I am open to internship, full-time, freelance, and collaboration opportunities in full-stack development, AI engineering, frontend development, and AI-powered web systems."
    >
      <ul className="grid sm:grid-cols-2">
        {tiles.map((tile) => (
          <li key={tile.name} className="border-b border-divider sm:odd:border-r sm:odd:border-r-border">
            <LinkTile {...tile} />
          </li>
        ))}
      </ul>
      <p className="meta px-4 py-3 text-center sm:px-6">Based in {personalInfo.location}</p>
    </SectionFrame>
  );
}
