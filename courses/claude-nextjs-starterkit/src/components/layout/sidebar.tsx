"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Settings, Users, BarChart3 } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

const sidebarLinks = [
  { href: "/dashboard", label: "개요", icon: LayoutDashboard },
  { href: "/dashboard/analytics", label: "분석", icon: BarChart3 },
  { href: "/dashboard/users", label: "사용자", icon: Users },
  { href: "/dashboard/settings", label: "설정", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex w-64 border-r flex-col bg-sidebar text-sidebar-foreground">
      {/* 로고 헤더 */}
      <div className="h-16 border-b flex items-center px-4 font-bold text-lg shrink-0">
        <Link href="/">StarterKit</Link>
      </div>

      {/* 네비게이션 */}
      <ScrollArea className="flex-1 py-4">
        <nav className="px-3 space-y-1">
          {sidebarLinks.map(({ href, label, icon: Icon }) => (
            <Button
              key={href}
              variant={pathname === href ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-2",
                pathname === href && "font-medium"
              )}
              asChild
            >
              <Link href={href}>
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </Link>
            </Button>
          ))}
        </nav>
      </ScrollArea>

      {/* 하단 영역 */}
      <div className="shrink-0">
        <Separator />
        <div className="p-4 flex justify-end">
          <ThemeToggle />
        </div>
      </div>
    </aside>
  )
}
