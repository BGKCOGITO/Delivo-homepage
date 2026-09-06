import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import "./globals.css";
const title = "DELIVO | 택배 대리점 기사·근무표·노선 관리";
const description = "택배 대리점 대표·관리자를 위한 DELIVO. 기사·근무표·노선 기본관리는 Basic 무료, 정산·운영통계 등은 Premium. 실제 회사앱 화면을 확인하고 회사웹에서 가입하거나 카카오로 도입을 상담하세요.";
export const metadata: Metadata = {
  metadataBase: new URL(SITE.home),
  title: { default: title, template: "%s | DELIVO" },
  description,
  keywords: ["DELIVO", "딜리보", "택배 대리점 관리", "택배회사 프로그램", "기사관리", "근무표", "노선관리", "정산관리"],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: SITE.home, siteName: "DELIVO", type: "website", locale: "ko_KR", images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "DELIVO 택배 대리점 운영관리" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/twitter-image.png"] },
  robots: { index: true, follow: true },
};
const schema = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "DELIVO", applicationCategory: "BusinessApplication", operatingSystem: "Android, Web", url: SITE.home, description, creator: { "@type": "Organization", name: "BGK", url: SITE.bgk } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ko"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}/>{children}</body></html>;
}
