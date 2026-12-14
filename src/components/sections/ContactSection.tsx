import { ContactCorners } from "@/components/motion/ContactCorners";
import { ArrowRight, Download, Mail, MessageCircle, Phone } from "lucide-react";
import { personalInfo, socialLinks } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const whatsappHref = personalInfo.phone
  ? `https://wa.me/62${personalInfo.phone.replace(/^0/, "")}`
  : "#contact";

export function ContactSection() {
  return (
    <section id="contact" data-header-dark="true" className="contact-section scroll-mt-24 py-10 sm:py-14"><ContactCorners/>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/70 bg-white/70 p-5 shadow-soft backdrop-blur-xl sm:p-8">
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something together."
            description="I am open to internship, full-time, freelance, and collaboration opportunities in full-stack development, AI engineering, frontend development, and AI-powered web systems."
          />
          <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr] sm:mt-6 sm:gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm sm:p-6">
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Email</p>
                  <p className="mt-1.5 text-sm font-medium text-slate-800">{personalInfo.email}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Location</p>
                  <p className="mt-1.5 text-sm font-medium text-slate-800">{personalInfo.location}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-500">LinkedIn</p>
                  <p className="mt-1.5 break-all text-sm font-medium text-slate-800">{socialLinks[0].href}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-500">GitHub</p>
                  <p className="mt-1.5 break-all text-sm font-medium text-slate-800">{socialLinks[1].href}</p>
                </div>
                {personalInfo.showPublicPhone && personalInfo.phone ? (
                  <div className="sm:col-span-2">
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Phone</p>
                    <p className="mt-1.5 text-sm font-medium text-slate-800">{personalInfo.phone}</p>
                  </div>
                ) : null}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
                <Button href={`mailto:${personalInfo.email}`}>
                  <Mail size={16} />
                  Send Email
                </Button>
                <Button href={socialLinks[0].href} variant="secondary">
                  <ArrowRight size={16} />
                  LinkedIn
                </Button>
                <Button href={socialLinks[1].href} variant="secondary">
                  <ArrowRight size={16} />
                  GitHub
                </Button>
                <Button href={personalInfo.cvPath} variant="ghost" download ariaLabel="Download CV PDF">
                  <Download size={16} />
                  Download CV
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm sm:p-6">
              <p className="text-sm leading-7 text-slate-600">
                The phone number is available for direct conversation through WhatsApp or call actions below.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 sm:mt-5 sm:gap-3">
                <Button href={whatsappHref} variant="secondary" ariaLabel="Chat via WhatsApp">
                  <MessageCircle size={16} />
                  Chat on WhatsApp
                </Button>
                <Button href={`tel:${personalInfo.phone}`} variant="secondary" ariaLabel="Call phone number">
                  <Phone size={16} />
                  Call Number
                </Button>
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-600">
                You can also contact me through the email and social buttons on the left.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
