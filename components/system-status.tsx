import Link from "next/link"
import { IconArrowUpRight } from "@tabler/icons-react"

import { cn } from "@/lib/utils"
import {
  getSystemStatus,
  STATUS_PAGE_URL,
  type SystemStatus,
} from "@/lib/system-status"

const PRESENTATION: Record<
  SystemStatus["level"],
  { label: string; dot: string | null }
> = {
  operational: { label: "Semua sistem berjalan normal", dot: "bg-emerald-500" },
  degraded: { label: "Sebagian layanan melambat", dot: "bg-amber-400" },
  outage: { label: "Sebagian layanan terganggu", dot: "bg-red-500" },
  maintenance: { label: "Sedang ada pemeliharaan", dot: "bg-blue-500" },
  unknown: { label: "Status sistem", dot: null },
}

function present({ level, hasOngoingIncident }: SystemStatus) {
  // Insiden ditulis manual di Kener dan tidak mengubah pageStatus (yang hanya
  // dihitung dari monitor); jangan tampil "normal" saat insiden masih dibuka.
  if (level === "operational" && hasOngoingIncident) {
    return { label: "Ada gangguan yang sedang ditangani", dot: "bg-amber-400" }
  }
  return PRESENTATION[level]
}

export default async function SystemStatusLink({
  className,
}: {
  className?: string
}) {
  const { label, dot } = present(await getSystemStatus())

  return (
    <Link
      href={STATUS_PAGE_URL}
      target="_blank"
      rel="noopener"
      className={cn(
        "group inline-flex items-center gap-2 rounded-full border bg-muted/40 py-1.5 pr-3 pl-2.5 text-sm text-foreground duration-150 hover:border-foreground/20 hover:bg-muted",
        className
      )}
    >
      {dot && (
        <span aria-hidden className="relative flex size-2">
          <span
            className={cn(
              "absolute inline-flex size-full rounded-full opacity-60 motion-safe:animate-ping",
              dot
            )}
          />
          <span
            className={cn("relative inline-flex size-2 rounded-full", dot)}
          />
        </span>
      )}
      {label}
      <IconArrowUpRight
        aria-hidden
        className="size-3.5 text-muted-foreground duration-150 group-hover:text-foreground"
      />
    </Link>
  )
}
