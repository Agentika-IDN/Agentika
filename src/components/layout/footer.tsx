import Link from "next/link"
import { AGENTIKALogo } from "@/components/branding/agentika-logo"

const linkClassName = "hover:text-primary"

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container px-4 pb-24 pt-12 md:px-6 md:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2">
            <Link
              href="/"
              className="inline-flex"
              aria-label="Agentika, kembali ke beranda"
            >
              <AGENTIKALogo size="lg" />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Platform AI untuk UMKM Indonesia. Tools AI, tutorial otomatisasi,
              dan strategi side hustle.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Platform</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/blog" className={linkClassName}>Blog</Link></li>
              <li><Link href="/learn" className={linkClassName}>Learn</Link></li>
              <li><Link href="/faq" className={linkClassName}>FAQ</Link></li>
              <li><Link href="/tentang" className={linkClassName}>Tentang</Link></li>
              <li><Link href="/kontak" className={linkClassName}>Kontak</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Kebijakan</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/kebijakan-editorial" className={linkClassName}>Kebijakan Editorial</Link></li>
              <li><Link href="/privasi" className={linkClassName}>Kebijakan Privasi</Link></li>
              <li><Link href="/disclaimer" className={linkClassName}>Disclaimer</Link></li>
              <li><Link href="/syarat-ketentuan" className={linkClassName}>Syarat dan Ketentuan</Link></li>
              <li>
                <Link href="https://x.com/Agentika_ai" target="_blank" rel="noopener noreferrer" className={linkClassName}>
                  Twitter / X
                </Link>
              </li>
              <li>
                <Link href="https://github.com/Agentika-IDN/Agentika" target="_blank" rel="noopener noreferrer" className={linkClassName}>
                  GitHub
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} AGENTIKA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
