import RootImage from "../../opengraph-image";
import { site } from "@/content/site";

// /privacy öz openGraph obyektini verir və bu, kökdəki OG şəklini əvəz edir; ona görə eyni şəkil burada da var.
export const alt = `${site.name}: Məxfilik siyasəti`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return RootImage();
}
