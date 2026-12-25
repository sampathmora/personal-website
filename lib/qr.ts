import QRCode from "qrcode";
import { getSiteUrl } from "@/lib/site";

const qrOptions = {
  errorCorrectionLevel: "H" as const,
  margin: 4,
  color: {
    dark: "#111110",
    light: "#ffffff",
  },
};

export type SiteQr = {
  url: string;
  svg: string;
  png: string;
};

export async function getSiteQr(): Promise<SiteQr> {
  "use cache";
  const url = getSiteUrl();
  const [svg, png] = await Promise.all([
    QRCode.toString(url, {
      ...qrOptions,
      type: "svg",
      width: 512,
    }),
    QRCode.toDataURL(url, {
      ...qrOptions,
      width: 1024,
    }),
  ]);

  return { url, svg, png };
}
