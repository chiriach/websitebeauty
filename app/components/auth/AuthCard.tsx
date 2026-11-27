import Header from "../Header";
import Footer from "../Footer";

// Shared frame for the login and register pages: header, centered card, footer.
export default function AuthCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white">
      <Header />
      <section className="min-h-screen bg-[#fafaf9] pt-32 pb-20">
        <div className="mx-auto max-w-md px-6">
          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <div className="text-center">
              <h1 className="font-serif text-3xl md:text-4xl text-[#002147]">{title}</h1>
              <div className="h-1 w-16 bg-[#b87333] mx-auto mt-4"></div>
              <p className="mt-6 text-gray-600">{subtitle}</p>
            </div>
            <div className="mt-8">{children}</div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
