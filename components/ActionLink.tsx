import type { ComponentProps } from "react";
import { SITE } from "@/lib/site";
import Icon from "@/components/Icon";
type Kind = "signup" | "kakao" | "phone" | "company_app" | "driver_app";
type Props = ComponentProps<"a"> & { kind: Kind; placement: string; showIcon?: boolean };
const destinations: Record<Kind, string> = { signup: SITE.signup, kakao: SITE.kakao, phone: SITE.telephone, company_app: SITE.companyPlay, driver_app: SITE.driverPlay };
export default function ActionLink({ kind, placement, children, className = "", showIcon = true, ...props }: Props) {
  const isStore = kind === "company_app" || kind === "driver_app";
  return <a href={destinations[kind]} className={className} data-landing-action={kind} data-placement={placement} {...(isStore ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props}>
    {showIcon && kind === "kakao" && <Icon name="chat"/>}
    {showIcon && kind === "phone" && <Icon name="phone"/>}
    {children}
    {showIcon && kind === "signup" && <Icon name="arrow"/>}
    {showIcon && isStore && <Icon name="arrow"/>}
  </a>;
}
