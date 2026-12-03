import Image from "next/image";
import logo from "../../public/brand/logo.png";

type Props = { size?: number; className?: string; preload?: boolean; alt?: string };

/** Loqo linkinə `group` verilir: hover-də qazan bir az əyilib böyüyür. */
export const logoHover =
  "transition-transform duration-300 ease-out group-hover:[transform:rotate(-12deg)_scale(1.1)] motion-reduce:group-hover:transform-none";

export function Logo({ size = 40, className = "", preload = false, alt = "" }: Props) {
  return <Image src={logo} width={size} height={size} alt={alt} preload={preload} className={className} />;
}
