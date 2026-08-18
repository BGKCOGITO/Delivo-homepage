import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://delivo.bgkcogito.co.kr"),
  title: { default: "DELIVO | 택배회사 운영을 하나로", template: "%s | DELIVO" },
  description: "택배회사의 기사, 근무표, 휴무, 노선, 수량, 정산, 공지와 채팅을 회사용·기사용 앱과 웹으로 연결하는 DELIVO 공식 홈페이지입니다.",
  keywords: ["DELIVO","딜리보","택배회사 프로그램","택배기사 앱","근무표","노선관리","정산관리","용차","택배 구인구직"],
  alternates: { canonical: "/" },
  openGraph: { title:"DELIVO | 택배회사 운영을 하나로", description:"회사와 기사, 용차와 구인구직까지 연결하는 택배 운영 플랫폼", url:"https://delivo.bgkcogito.co.kr", siteName:"DELIVO", type:"website", locale:"ko_KR", images:[{url:"/opengraph-image.png",width:1200,height:630,alt:"DELIVO"}] },
  twitter: { card:"summary_large_image", title:"DELIVO | 택배회사 운영을 하나로", description:"택배 현장을 위한 회사·기사 운영 플랫폼", images:["/twitter-image.png"] },
  robots: { index:true, follow:true },
};

const schema = { "@context":"https://schema.org", "@type":"SoftwareApplication", name:"DELIVO", applicationCategory:"BusinessApplication", operatingSystem:"Android, Web", url:"https://delivo.bgkcogito.co.kr", creator:{"@type":"Organization",name:"BGK",url:"https://bgkcogito.co.kr"} };

export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ko"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>{children}</body></html>; }
