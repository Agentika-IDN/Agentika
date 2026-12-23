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
    <img
      src="/brand/spark-a-mark.png"
      alt={title}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      className={cn("h-8 w-8 shrink-0 object-contain", className)}
    />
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
