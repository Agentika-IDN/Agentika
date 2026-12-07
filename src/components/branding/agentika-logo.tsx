import { cn } from "@/lib/utils"

/**
 * Agentika Spark A.
 * Warna mark sengaja hard-coded (bukan token tema) supaya logo identik
 * di light mode, dark mode, favicon, dan aset di public/brand.
 * Amber #FD9F07 = primary brand, Electric Blue #405EFB = aksen AI.
 */
export const BRAND_COLORS = {
  amber: "#FD9F07",
  blue: "#405EFB",
  navy: "#080B12",
  white: "#FAFAFA",
} as const

type AgentikaMarkProps = {
  className?: string
  /** Isi jika mark berdiri sendiri tanpa wordmark, untuk aksesibilitas. */
  title?: string
}

export function AgentikaMark({ className, title }: AgentikaMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-8 w-8 shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M12 39L24 10L36 39"
        stroke={BRAND_COLORS.amber}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M24 25Q24 30 29 30Q24 30 24 35Q24 30 19 30Q24 30 24 25Z" fill={BRAND_COLORS.amber} />
      <circle cx="37" cy="11" r="2.75" fill={BRAND_COLORS.blue} />
    </svg>
  )
}

const SIZES = {
  sm: { mark: "h-6 w-6", text: "text-lg" },
  md: { mark: "h-8 w-8", text: "text-xl" },
  lg: { mark: "h-10 w-10", text: "text-2xl" },
} as const

type AGENTIKALogoProps = {
  className?: string
  showWordmark?: boolean
  size?: keyof typeof SIZES
}

export function AGENTIKALogo({ className, showWordmark = true, size = "md" }: AGENTIKALogoProps) {
  const s = SIZES[size]

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <AgentikaMark className={s.mark} title={showWordmark ? undefined : "Agentika"} />
      {showWordmark ? (
        <span className={cn("font-bold tracking-tight text-foreground", s.text)}>Agentika</span>
      ) : null}
    </span>
  )
}
