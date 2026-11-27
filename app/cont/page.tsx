import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { logoutAction } from "@/lib/auth-actions";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Contul meu",
  robots: { index: false, follow: false },
};

function formatData(date: Date) {
  return date.toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" });
}

export default async function ContPage() {
  // Only logged-in users can see this page.
  const session = await auth();
  if (!session?.user?.id) redirect("/autentificare?callbackUrl=/cont");

  // Read fresh data from the database (name, email, enrolled courses).
  const user = await db.user.findUnique({
    where: { id: session.user.id },
    include: {
      enrollments: {
        include: { course: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  // The account was deleted while the user was still logged in.
  if (!user) redirect("/autentificare");

  return (
    <div className="bg-white">
      <Header />
      <section className="min-h-screen bg-[#fafaf9] pt-32 pb-20">
        <div className="mx-auto max-w-4xl px-6">
          <h1 className="font-serif text-4xl md:text-5xl text-[#002147]">
            Bună, {user.name ?? "bine ai venit"}!
          </h1>
          <div className="h-1 w-16 bg-[#b87333] mt-4 mb-12"></div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Account details */}
            <div className="rounded-2xl bg-white p-8 shadow-lg lg:col-span-1">
              <h2 className="font-serif text-2xl text-[#b87333]">Datele contului</h2>
              <dl className="mt-6 flex flex-col gap-4">
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-gray-500">Nume</dt>
                  <dd className="mt-1 text-[#002147]">{user.name ?? "—"}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-gray-500">Email</dt>
                  <dd className="mt-1 break-all text-[#002147]">{user.email}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-gray-500">Membru din</dt>
                  <dd className="mt-1 text-[#002147]">{formatData(user.createdAt)}</dd>
                </div>
              </dl>

              <form action={logoutAction} className="mt-8">
                <button
                  type="submit"
                  className="w-full rounded-lg border border-[#002147] px-6 py-3 text-sm font-medium uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#002147] hover:text-white"
                >
                  Ieșire din cont
                </button>
              </form>
            </div>

            {/* Enrolled courses */}
            <div className="rounded-2xl bg-white p-8 shadow-lg lg:col-span-2">
              <h2 className="font-serif text-2xl text-[#b87333]">Cursurile mele</h2>

              {user.enrollments.length === 0 ? (
                <div className="mt-6">
                  <p className="text-gray-600">Nu ești înscris(ă) încă la niciun curs.</p>
                  <Link
                    href="/cursuri"
                    className="mt-4 inline-flex items-center gap-2 text-[#b87333] font-medium hover:text-[#d4a574] transition-colors uppercase tracking-wider text-sm group"
                  >
                    Vezi cursurile disponibile
                    <span className="transform group-hover:translate-x-1 transition-transform duration-200">→</span>
                  </Link>
                </div>
              ) : (
                <ul className="mt-6 flex flex-col gap-4">
                  {user.enrollments.map(({ course, createdAt }) => (
                    <li key={course.id}>
                      <Link
                        href={`/cursuri/${course.slug}`}
                        className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 p-5 transition-shadow hover:shadow-md"
                      >
                        <div>
                          <p className="font-serif text-xl text-[#002147]">{course.title}</p>
                          <p className="mt-1 text-sm text-gray-500">Înscris(ă) pe {formatData(createdAt)}</p>
                        </div>
                        <span className="text-[#b87333]">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
