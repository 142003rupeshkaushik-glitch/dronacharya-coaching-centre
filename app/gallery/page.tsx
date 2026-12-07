import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Gallery } from "@/components/gallery/Gallery";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = pageMetadata({
  title: "Gallery – Life at Dronacharya",
  description: "Photos from Dronacharya Coaching Center, Bahadurgarh — institute, classrooms, teaching sessions, student activities, seminars, felicitation events and scholarships.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={<>Life at <span className="text-gradient-brand">Dronacharya</span></>}
        description="A look inside our institute — classrooms, quizzes, seminars, felicitations and scholarship moments."
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
      />
      <section className="section-y bg-white" aria-label="Photo gallery">
        <div className="container-x">
          <Gallery />
        </div>
      </section>
      <CtaBand title="Come and see the institute in person" text="Visit us on Railway Road, under the metro line near Pillar 844 — Monday to Saturday, 8 AM to 7 PM." />
    </>
  );
}
