import Link from "next/link"
import Image from "next/image"

import Footer from "@/components/footer-2"

export type LegalSection = { title: string; body: React.ReactNode }

// Kerangka bersama halaman legal (kebijakan privasi, syarat & ketentuan).
export function LegalPage({
  title,
  effectiveSince,
  sections,
}: {
  title: string
  effectiveSince: string
  sections: LegalSection[]
}) {
  return (
    <>
      <header className="mx-auto max-w-3xl px-6 pt-10">
        <Link href="/" aria-label="kembali ke beranda">
          <Image
            src="/img/enola-dark.svg"
            alt="Enola"
            width={300}
            height={300}
            className="h-8 w-auto dark:brightness-0 dark:invert"
          />
        </Link>
      </header>

      <main className="mx-auto max-w-3xl px-6 pt-16">
        <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Berlaku sejak {effectiveSince}
        </p>

        <div className="mt-12 space-y-10 leading-relaxed text-muted-foreground">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="mb-3 text-lg font-medium text-foreground">
                {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </>
  )
}

export function ContactEmail() {
  return (
    <a href="mailto:support@enola.id" className="text-primary underline">
      support@enola.id
    </a>
  )
}
