import { site } from "@/lib/content";
import { getSiteUrl } from "@/lib/site";

export function buildVCard() {
  const website = getSiteUrl();

  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Mora;Sampath;;;",
    `FN:${site.name}`,
    `TITLE:${site.role}`,
    "ORG:Insight Global",
    `EMAIL;TYPE=INTERNET:${site.email}`,
    `URL:${website}`,
    `URL;TYPE=LinkedIn:${site.linkedin}`,
    "END:VCARD",
    "",
  ].join("\r\n");
}
