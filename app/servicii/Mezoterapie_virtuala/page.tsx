import Header from "../../components/Header";
import Image from "next/image";
import Border from "../../components/Footer";

export default function Mezoterapie_virtuala() {
  return (
    <div className="bg-white">
      <Header />
      <section className="min-h-screen bg-white pt-32 pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Side - Text Content */}
            <div className="flex flex-col gap-6">
              <h1 className="text-4xl md:text-5xl font-serif text-[#002147]">
                Mezoterapie Virtuală
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Ce este Mezoterapie Virtuală?
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Ce este Mezoterapia virtuală
                Mezoterapia virtuală este o procedură estetică modernă care permite introducerea substanțelor active în piele fără injectare, prin tehnologii ce cresc temporar permeabilitatea cutanată. Această metodă oferă pielii hidratare, revitalizare și susținere metabolică, fără disconfort. Ingredientele active pătrund mai eficient în piele, contribuind la îmbunătățirea texturii, luminozității și elasticității. Procedura este ideală pentru întreținere, prevenție și revitalizare, fiind potrivită pentru majoritatea tipurilor de ten.
                Se utilizeaza pentru:
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#b87333] flex-shrink-0"></span>
                  efect de glow imediat (ten luminos și revitalizat)
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#b87333] flex-shrink-0"></span>
                  hidratare intensă fără injectare
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#b87333] flex-shrink-0"></span>
                  netezirea liniilor fine și îmbunătățirea texturii
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#b87333] flex-shrink-0"></span>
                  stimularea proceselor naturale de regenerare
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#b87333] flex-shrink-0"></span>
                  creșterea elasticității și tonusului pielii
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#b87333] flex-shrink-0"></span>
                  revitalizare profundă fără disconfort
                </li>
              </ul>
              <div className="mt-10 p-6 bg-white rounded-lg ">
                <p className="text-lg text-[#002147] font-medium">
                   <a href="https://wa.me/40769057471" className="text-[#b87333] hover:text-[#d4a574] transition-colors">Contacteaza-ma pe Whatsapp</a>
                </p>
              </div>
            </div>

            {/* Right Side - Images */}
            <div className="flex flex-col gap-6 justify-center">
              <div className="flex justify-center">
                <Image
                  src="/mezoterapie_virtuala.jpeg"
                  alt="mezoterapie_virtuala.jpeg"
                  width={400}
                  height={400}
                  className="rounded-2xl shadow-lg object-contain"
                />
              </div>
            </div>
          </div>
        </div>
        
        
      </section>
      <Border />
    </div>
  );
}
