import Link from "next/link";
import Image from "next/image";
import logo from "@/asset/logomain.png";

// The XBD logo from our own assets, in place of the redesign's placeholder mark.
export default function Brand({ label = "XBD home", className = "" }) {
  return (
    <Link className={`brand ${className}`.trim()} href="/" aria-label={label}>
      <Image className="brand__logo" src={logo} alt="" priority />
    </Link>
  );
}
