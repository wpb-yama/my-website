import { FileText, Linkedin, Mail } from "lucide-react"

const contactCards = [
  {
    icon: Mail,
    label: "Email",
    value: "morgan@example.com",
    href: "mailto:morgan@example.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/morganhale",
    href: "https://linkedin.com/in/morganhale",
  },
  {
    icon: FileText,
    label: "Resume",
    value: "Download PDF",
    href: "/resume.pdf",
  },
]

export function Contact() {
  return (
    <section id="contact" className="bg-muted/50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="lg:max-w-md">
            <p className="text-sm font-medium tracking-widest uppercase text-primary">
              Contact
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-tight text-foreground text-balance md:text-5xl">
              {"Let's build something meaningful together"}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {"I'm always interested in connecting with fellow design leaders, discussing product strategy, or exploring new opportunities."}
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:w-[420px]">
            {contactCards.map((card) => (
              <a
                key={card.label}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-5 rounded-xl border border-border bg-background px-6 py-5 transition-colors hover:border-primary/30"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <card.icon size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{card.label}</p>
                  <p className="font-medium text-foreground">{card.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
