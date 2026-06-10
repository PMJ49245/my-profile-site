import type { LucideIcon } from "lucide-react"

export interface NavLink {
  href: string
  label: string
  icon?: LucideIcon
}

export interface StatCard {
  title: string
  value: string
  icon: LucideIcon
  delta: string
  deltaLabel: string
}

export interface Feature {
  icon: LucideIcon
  title: string
  description: string
}
