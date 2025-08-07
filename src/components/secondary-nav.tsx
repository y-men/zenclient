import Link from "next/link";

interface SecondaryNavProps {
  href: string;
  label: string;
}

export default function SecondaryNav({ href, label }: SecondaryNavProps) {
  return (
    <div className="ms-auto">
      <Link href={href} className="nav-link p-0 pe-2">
        {label}
      </Link>
    </div>
  );
}
