// Ringkasan status layanan dari status page Kener (status.enola.id).
//
// Sumbernya data halaman publik Kener (`/__data.json`, data yang sama yang
// dirender di halaman status), bukan API v4: API key Kener tidak punya scope
// read-only, jadi menaruhnya di landing berarti menaruh kunci tulis penuh.
// Format ini internal SvelteKit (devalue) dan bisa berubah saat Kener
// di-upgrade; semua kegagalan parse berujung status "unknown", footer tetap
// tampil sebagai link biasa.

export const STATUS_PAGE_URL =
  process.env.STATUS_PAGE_URL?.replace(/\/+$/, "") || "https://status.enola.id"

// Halaman di-regenerate paling cepat tiap 60 detik (ISR), bukan per request.
const REVALIDATE_SECONDS = 60
// Status page lambat tidak boleh menahan render landing.
const FETCH_TIMEOUT_MS = 3000

export type SystemStatusLevel =
  "operational" | "degraded" | "outage" | "maintenance" | "unknown"

export type SystemStatus = {
  level: SystemStatusLevel
  /** Ada insiden yang dibuka manual di Kener dan belum selesai. */
  hasOngoingIncident: boolean
}

const UNKNOWN: SystemStatus = { level: "unknown", hasOngoingIncident: false }

// statusClass dari Kener: GetStatusBgColor → "bg-up" | "bg-down" | ...
const LEVEL_BY_CLASS: Record<string, SystemStatusLevel> = {
  "bg-up": "operational",
  "bg-degraded": "degraded",
  "bg-down": "outage",
  "bg-maintenance": "maintenance",
}

type DevalueNode = { type?: string; data?: unknown[] }

// devalue: `data` adalah array datar; objek menyimpan indeks ke elemen lain.
function deref(data: unknown[], index: unknown): unknown {
  return typeof index === "number" && index >= 0 ? data[index] : undefined
}

export function parseKenerPageData(payload: unknown): SystemStatus {
  const nodes = (payload as { nodes?: unknown })?.nodes
  if (!Array.isArray(nodes)) return UNKNOWN

  for (const node of nodes as DevalueNode[]) {
    const data = node?.data
    if (node?.type !== "data" || !Array.isArray(data)) continue

    const root = data[0] as Record<string, unknown> | undefined
    if (!root || typeof root !== "object" || !("pageStatus" in root)) continue

    const pageStatus = deref(data, root.pageStatus) as
      Record<string, unknown> | undefined
    const statusClass = deref(data, pageStatus?.statusClass)
    const incidents = deref(data, root.ongoingIncidents)

    return {
      level:
        (typeof statusClass === "string" && LEVEL_BY_CLASS[statusClass]) ||
        "unknown",
      hasOngoingIncident: Array.isArray(incidents) && incidents.length > 0,
    }
  }
  return UNKNOWN
}

export async function getSystemStatus(): Promise<SystemStatus> {
  try {
    const res = await fetch(`${STATUS_PAGE_URL}/__data.json`, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    })
    if (!res.ok) return UNKNOWN
    return parseKenerPageData(await res.json())
  } catch {
    return UNKNOWN
  }
}
