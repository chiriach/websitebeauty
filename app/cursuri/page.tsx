import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { db } from "@/lib/db";
import { COURSE_PLACEHOLDER_IMAGE, formatPret } from "@/lib/format";

// Read from the database on every request (not frozen at build time).
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cursuri",
  description: "Cursuri profesionale de specializare cu Alexandra Mărcuț.",
};

export default async function CursuriPage() {
  const cursuri = await db.course.findMany({
    where: { published: true },
    orderBy: { createdAt: "asc" },
    include: { _count: { select: { lessons: true } } },
  });

  return (
    <div className="bg-white">
      <Header />
      <section className="min-h-screen bg-[#fafaf9] pt-32 pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="text-4xl md:text-5xl font-serif text-[#002147]">Cursuri</h1>
          <div className="h-1 w-16 bg-[#b87333] mt-4 mb-12"></div>

          {cursuri.length === 0 ? (
            <p className="text-gray-600">Momentan nu există cursuri disponibile.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {cursuri.map((curs) => (
                <Link
                  key={curs.id}
                  href={`/cursuri/${curs.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={curs.image ?? COURSE_PLACEHOLDER_IMAGE}
                      alt={curs.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="text-2xl font-serif text-[#002147]">{curs.title}</h2>
                    <p className="mt-3 flex-1 text-gray-600 leading-relaxed">
                      {curs.summary ?? curs.description}
                    </p>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="font-medium text-[#b87333]">{formatPret(curs.price)}</span>
                      <span className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-[#002147] group-hover:text-[#b87333] transition-colors">
                        {curs._count.lessons > 0 && `${curs._count.lessons} lecții · `}Vezi detalii
                        <span className="transform group-hover:translate-x-1 transition-transform duration-200">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}
