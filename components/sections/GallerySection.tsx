import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Gallery } from "@/components/gallery/Gallery";
import { btn, cx, size } from "@/lib/ui";

export function GallerySection() {
  return (
    <section id="gallery" className="section-y bg-white" aria-labelledby="gallery-title">
      <div className="container-x">
        <SectionHeading eyebrow="Gallery" title={<span id="gallery-title">Life at Dronacharya</span>} description="Classrooms, quizzes, seminars, felicitations and scholarship moments." />
        <Gallery limit={6} showFilters={false} />
        <div className="mt-10 text-center">
          <Link href="/gallery" className={cx(btn.secondary, size.md)}>
            VIEW FULL GALLERY <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
