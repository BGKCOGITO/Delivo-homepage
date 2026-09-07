import Image from "next/image";
import ActionLink from "@/components/ActionLink";
import Icon from "@/components/Icon";
import { SITE } from "@/lib/site";
const links = [["어떤 점이 달라지나요?", "#about"], ["실제 화면", "#screens"], ["이용요금", "#pricing"], ["시작 방법", "#start"]] as const;
export default function Header() {
  return <header className="site-header">
    <div className="shell header-inner">
      <a href="#top" className="brand" aria-label="DELIVO 홈페이지 처음으로"><Image src="/images/delivo-logo.png" alt="DELIVO" width={184} height={71} sizes="146px" className="brand-image" preload /></a>
      <nav className="desktop-nav" aria-label="주요 메뉴">{links.map(([label,href]) => <a href={href} key={href}>{label}</a>)}</nav>
      <div className="header-actions"><a className="login-link" href={SITE.login}>회사 로그인</a><ActionLink kind="signup" placement="header" className="button primary small" showIcon={false}>Premium 14일 체험</ActionLink></div>
      <details className="mobile-menu" id="mobile-menu"><summary aria-label="메뉴 열기"><Icon name="menu"/></summary><nav aria-label="모바일 메뉴">{links.map(([label,href]) => <a href={href} key={href}>{label}</a>)}<a href="#ecosystem">앱 설치</a><a href={SITE.login}>회사 로그인</a></nav></details>
    </div>
  </header>;
}
