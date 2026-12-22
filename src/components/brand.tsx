import { site } from "@/config/site";

export function Brand() {
  return <span className="brand">
    {/* The emblem is kept as a replaceable asset in the site configuration. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={site.logo} alt="" width="40" height="46" />
    <span className="brand-text"><strong>{site.name}</strong><small>{site.subtitle}</small></span>
  </span>;
}

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20.2l1.3-4.6a8.5 8.5 0 1 1 16.2-4.1Z"/>
    <path d="M9 7.5c-.5.1-1.1.9-1 1.7.3 2.8 3.8 6.2 6.5 6.4.9.1 1.7-.8 1.8-1.5l-2.4-1.2-1 1c-1.5-.6-2.7-1.8-3.4-3.3l.9-.9L9.5 7.5Z"/>
  </svg>;
}

export function SocialIcon({ name }: { name: "instagram" | "facebook" }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === "instagram" ? <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></> :
      <path d="M14 21v-8h3l.5-3H14V8c0-1 .4-2 2-2h2V3.3c-.7-.2-1.8-.3-3-.3-3 0-5 1.8-5 5v2H7v3h3v8"/>}
  </svg>;
}
