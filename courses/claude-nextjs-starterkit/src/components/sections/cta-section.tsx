import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl rounded-2xl border bg-card p-10 shadow-sm text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            지금 바로 시작하세요
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            복잡한 설정 없이 바로 개발을 시작할 수 있습니다.
            <br />
            스타터킷을 포크하고 나만의 프로젝트를 만들어보세요.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/register">
                무료로 시작하기
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">로그인</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
