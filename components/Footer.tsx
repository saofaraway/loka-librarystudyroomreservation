import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <span>LOKA · Library Study Rooms · Prototype</span>
      <Link href="/information">Need a hand? Visit Information & Help</Link>
    </footer>
  );
}
