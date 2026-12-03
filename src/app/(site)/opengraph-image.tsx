import RootImage from "../opengraph-image";
import { site } from "@/content/site";

// Bu seqmentin səhifələri öz openGraph obyektini (url) verir və bu, kökdəki OG şəklini əvəz edir;
// ona görə eyni şəkil burada da elan olunur.
export const alt = `${site.name}: Evdə bunlar var, nə bişirim?`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return RootImage();
}
