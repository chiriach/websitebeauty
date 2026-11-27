import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { db } from "@/lib/db";

// Read from the database on every request (not frozen at build time).
export const dynamic = "force-dynamic";

function formatPret(bani: number) {
  return `${(bani / 100).toLocaleString("ro-RO")} lei`;
}

export default async function CursuriPage() {
  const cursuri = await db.course.findMany({
    where: { published: true },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="bg-white">
      <Header />
      <section className="min-h-screen bg-white pt-32 pb-20">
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
                  className="rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
                >
                  <h2 className="text-2xl font-serif text-[#002147]">{curs.title}</h2>
                  <p className="mt-3 text-gray-600 leading-relaxed">{curs.description}</p>
                  <p className="mt-4 font-medium text-[#b87333]">{formatPret(curs.price)}</p>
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