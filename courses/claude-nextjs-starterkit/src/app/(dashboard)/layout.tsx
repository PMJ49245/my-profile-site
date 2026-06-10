import { Sidebar } from "@/components/layout/sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-auto">
        <header className="h-16 border-b flex items-center px-6 bg-background shrink-0">
          <h1 className="font-semibold">대시보드</h1>
        </header>
        <main className="flex-1 p-6 bg-muted/20">{children}</main>
      </div>
    </div>
  )
}
