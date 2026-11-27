import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cache } from "react";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { COURSE_PLACEHOLDER_IMAGE, WHATSAPP_URL, formatPret } from "@/lib/format";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

type Props = { params: Promise<{ slug: string }> };

// Loads one course with its lessons. `cache` makes sure the database is asked
// only once per visit, even though both the page and the tab title need it.
const getCourse = cache((slug: string) =>
  db.course.findUnique({
    where: { slug },
    include: {
      lessons: {
        orderBy: { position: "asc" },
        select: { id: true, title: true, position: true },
      },
    },
  }),
);

// Browser tab title + Google description for this course.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourse(slug);
  if (!course || !course.published) return {};
  return {
    title: course.title,
    description: course.summary ?? course.description.slice(0, 160),
  };
}

function LockIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M10 1a4.5 4.5 0 0 0-4.5 4.5V9H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-.5V5.5A4.5 4.5 0 0 0 10 1Zm3 8V5.5a3 3 0 1 0-6 0V9h6Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = await getCourse(slug);

  // Unknown slug or a course that isn't published yet -> 404 page.
  if (!course || !course.published) notFound();

  // Is the visitor logged in, and enrolled in this course?
  const session = await auth();
  const userId = session?.user?.id;
  const isEnrolled = userId
    ? Boolean(
        await db.enrollment.findUnique({
          where: { userId_courseId: { userId, courseId: course.id } },
        }),
      )
    : false;

  return (
    <div className="bg-white">
      <Header />

      {/* TOP: photo + title, summary, price, button */}
      <section className="bg-[#fafaf9] pt-32 pb-16">
        <div className="mx-auto max-w-6xl px-6">
          <Link
            href="/cursuri"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-[#002147] hover:text-[#b87333] transition-colors"
          >
            ← Toate cursurile
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={course.image ?? COURSE_PLACEHOLDER_IMAGE}
                alt={course.title}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-serif text-[#002147]">{course.title}</h1>
                <div className="h-1 w-16 bg-[#b87333] mt-4"></div>
              </div>

              {course.summary && (
                <p className="text-lg text-gray-600 leading-relaxed">{course.summary}</p>
              )}

              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <span className="text-3xl font-serif text-[#b87333]">{formatPret(course.price)}</span>
                {course.lessons.length > 0 && (
                  <span className="text-sm uppercase tracking-wider text-gray-500">
                    {course.lessons.length} {course.lessons.length === 1 ? "lecție" : "lecții"}
                  </span>
                )}
              </div>

              {isEnrolled ? (
                <div className="rounded-xl border border-[#b87333]/30 bg-[#f4eee8] p-5">
                  <p className="font-medium text-[#002147]">✓ Ești înscris(ă) la acest curs.</p>
                  <p className="mt-1 text-sm text-gray-600">
                    Lecțiile video vor fi disponibile aici în curând.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center px-8 py-4 bg-[#b87333] text-white font-medium rounded-lg hover:bg-[#d4a574] transition-colors uppercase tracking-wider shadow-lg hover:shadow-xl"
                  >
                    Înscrie-te pe WhatsApp
                  </a>
                  <p className="text-sm text-gray-500">
                    Plata online va fi disponibilă în curând.
                    {!userId && (
                      <>
                        {" "}Ai deja acest curs?{" "}
                        <Link
                          href={`/autentificare?callbackUrl=/cursuri/${course.slug}`}
                          className="text-[#b87333] font-medium hover:text-[#d4a574] transition-colors"
                        >
                          Autentifică-te
                        </Link>
                      </>
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM: full description + lesson list */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-serif text-[#b87333] mb-4">Despre curs</h2>
            {/* whitespace-pre-line: empty lines in the description become paragraphs */}
            <p className="whitespace-pre-line text-gray-600 leading-relaxed">{course.description}</p>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-[#b87333] mb-4">Lecții</h2>
            {course.lessons.length === 0 ? (
              <p className="text-gray-600">Lecțiile vor fi adăugate în curând.</p>
            ) : (
              <ol className="flex flex-col divide-y divide-gray-200 rounded-2xl border border-gray-200">
                {course.lessons.map((lesson, index) => (
                  <li key={lesson.id} className="flex items-center gap-4 px-5 py-4">
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#f4eee8] text-sm font-medium text-[#b87333]">
                      {index + 1}
                    </span>
                    <span className="flex-1 text-[#002147]">{lesson.title}</span>
                    {!isEnrolled && (
                      <span className="text-gray-400" title="Disponibil după înscriere">
                        <LockIcon />
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
