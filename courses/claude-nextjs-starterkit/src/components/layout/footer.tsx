import Link from "next/link"
import { Separator } from "@/components/ui/separator"

const footerLinks = {
  제품: [
    { label: "기능", href: "#features" },
    { label: "요금제", href: "#pricing" },
    { label: "대시보드", href: "/dashboard" },
  ],
  리소스: [
    { label: "문서", href: "#" },
    { label: "블로그", href: "#" },
    { label: "지원", href: "#" },
  ],
  계정: [
    { label: "로그인", href: "/login" },
    { label: "회원가입", href: "/register" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* 브랜드 */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-bold text-lg">
              StarterKit
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              Next.js 15 기반 프로덕션 레디 스타터킷
            </p>
          </div>

          {/* 링크 그룹 */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold mb-3">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <p className="text-center text-sm text-muted-foreground">
          © 2025 StarterKit. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
