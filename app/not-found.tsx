import Link from "next/link";
import { btn, cx, size } from "@/lib/ui";

export default function NotFound() {
  return (
    <section className="logo-watermark section-y bg-soft text-center">
      <div className="container-x">
        <p className="font-heading text-7xl font-extrabold text-brand-red">404</p>
        <h1 className="mt-4 text-3xl font-bold">This page could not be found</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">The page may have moved. Explore our courses or head back home.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={cx(btn.primary, size.md)}>Go to Home</Link>
          <Link href="/courses" className={cx(btn.secondary, size.md)}>Explore Courses</Link>
        </div>
      </div>
    </section>
  );
}
