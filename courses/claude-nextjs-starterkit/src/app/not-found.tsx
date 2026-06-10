import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <p className="text-8xl font-black text-muted-foreground/20 mb-4 select-none">
        404
      </p>
      <h1 className="text-3xl font-bold mb-2">페이지를 찾을 수 없습니다</h1>
      <p className="text-muted-foreground mb-8 max-w-sm">
        요청하신 페이지가 존재하지 않거나 다른 위치로 이동되었습니다.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Button variant="outline" asChild>
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            홈으로
          </Link>
        </Button>
        <Button asChild>
          <Link href="/dashboard">
            <Home className="mr-2 h-4 w-4" />
            대시보드
          </Link>
        </Button>
      </div>
    </div>
  )
}
