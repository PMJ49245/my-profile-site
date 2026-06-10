import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* 배경 그라데이션 */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-background to-secondary/20" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />

      <div className="container mx-auto px-4 text-center">
        <Badge variant="secondary" className="mb-6 gap-1.5 px-3 py-1">
          <Sparkles className="h-3.5 w-3.5" />
          Next.js 15 + TailwindCSS v4 + shadcn/ui
        </Badge>

        <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          빠르게 시작하는
          <br />
          <span className="text-primary">웹 개발 스타터킷</span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl leading-relaxed">
          Next.js 15, TypeScript, TailwindCSS v4, shadcn/ui로 구성된
          프로덕션 레디 스타터킷.
          <br />
          설정 없이 지금 바로 개발을 시작하세요.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/dashboard">
              대시보드 보기
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/register">무료로 시작하기</Link>
          </Button>
        </div>

        {/* 기술 스택 배지 */}
        <div className="mt-16 flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
          {["Next.js 15", "TypeScript", "TailwindCSS v4", "shadcn/ui", "lucide-react", "next-themes"].map(
            (tech) => (
              <span
                key={tech}
                className="rounded-full border bg-background px-3 py-1"
              >
                {tech}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  )
}
