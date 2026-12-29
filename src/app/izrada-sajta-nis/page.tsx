import type { Metadata } from "next";
import Link from "next/link";
import { MadeSection } from "@/components/Made";
import { Accent, PageSection, PageShell, Points, Questions, Stats, WhatsAppButton, button } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import { ClientCard } from "@/components/ServicePage";
import { flowHover } from "@/components/ui/flow-hover-button";
import { club, euro, hourTiers, landingPagePrice, premiumPrices } from "@/lib/pricing";

const description = `Izrada sajta u Nišu po meri, bez šablona. Jedna strana košta ${euro(landingPagePrice)}, sajt sa 5 strana ${euro(premiumPrices[0])}. Pogledajte sajtove koje možete odmah da otvorite.`;

export const metadata: Metadata = {
  title: "Izrada sajta Niš, cene i primeri",
  description,
  alternates: { canonical: "/izrada-sajta-nis" },
  openGraph: { url: "./", siteName: "Desnis", type: "website", locale: "sr_RS" },
};

const prices = [
  { name: "Landing page", what: "Jedna strana po meri, sa kontakt formom", price: euro(landingPagePrice) },
  { name: "Premium, 5 strana", what: "Sajt sa panelom u kom sami menjate sadržaj", price: euro(premiumPrices[0]) },
  { name: "Premium, 10 strana", what: "Više usluga, svaka na svojoj strani", price: euro(premiumPrices[1]) },
  { name: "Premium, 15 i više strana", what: "Veći sajtovi, blog, više lokacija", price: euro(premiumPrices[2]) },
  { name: `Paket od ${hourTiers[0].tokens} sati`, what: "Izmene na sajtu koji već imate", price: euro(hourTiers[0].price) },
  { name: "Desnis Club", what: `${club.tokens} sati svakog meseca`, price: `${euro(club.price)} mesečno` },
];

const local = [
  {
    name: "Vilindent",
    text: "Stomatološka ordinacija u Nišu. Više od 50 strana za mesec dana, od toga oko 30 za pojedinačne usluge, jer pacijenti tako i pretražuju.",
  },
  {
    name: "Veneda",
    text: "Restoran sa prenoćištem u Nišu. Meni, galerija, utisci gostiju i mapa na jednoj strani. Sajt je napravljen i objavljen za jedan dan.",
  },
  {
    name: "Invertolux",
    text: "Brend inverter klima u Srbiji. Svaki model ima svoju stranu, a tu su i ugradnja, garancija i katalog. Dizajn je bio gotov za dva dana, izrada za pet.",
  },
];

export default function IzradaSajtaPage() {
  return (
    <PageShell
      lang="sr-Latn"
      crumbs={[{ name: "Izrada sajta Niš", href: "/izrada-sajta-nis" }]}
      title={
        <>
          Izrada sajta u Nišu, <Accent>po meri vašeg posla</Accent>
        </>
      }
      intro={`Desnis je registrovan u Nišu i pravi sajtove za firme u Srbiji i inostranstvu. Sajt na jednoj strani košta ${euro(landingPagePrice)}, a sajt sa 5 strana ${euro(premiumPrices[0])}. Kad je gotov, potpuno je vaš.`}
      actions={
        <>
          <Link href="/contact" className={flowHover("dark", button)}>
            Pišite nam
          </Link>
          <WhatsAppButton />
        </>
      }
      closing={{
        title: "Recite nam šta vam treba",
        text: "Dovoljno je par rečenica: čime se bavite, imate li već sajt i šta želite da posetilac uradi. Možete pisati na srpskom.",
        button: "Pišite nam",
      }}
    >
      <PageSection
        title="Sajtovi iz Niša i Srbije"
        intro="Kliknite na karticu i otvorite sajt. Najbolje ga je pogledati na telefonu, kao što će ga gledati i vaši kupci."
      >
        <Reveal className="mt-12 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {local.map((item) => (
            <div key={item.name}>
              <ClientCard
                name={item.name}
                className="w-full"
                sizes="(min-width: 1024px) 376px, (min-width: 640px) 50vw, 100vw"
              />
              <h3 className="mt-5 text-xl tracking-[-0.4px]">{item.name}</h3>
              <p className="mt-3 text-base font-light leading-6 text-white/65">{item.text}</p>
            </div>
          ))}
        </Reveal>
      </PageSection>

      <PageSection
        title="Primer iz Niša: Vilindent"
        intro="Pre novog sajta ordinacija se nije rangirala na Google-u. Mesec i po dana kasnije bila je na prvoj strani. Ovo je jedan mesec, oktobar 2026."
      >
        <Stats
          items={[
            { value: "256", label: "klikova iz Google pretrage", note: "Prikazan 7.900 puta" },
            { value: "34", label: "poziva sa Google-a", note: "88% više nego u septembru" },
            { value: "496", label: "ljudi je videlo Google profil", note: "55% više nego godinu dana ranije" },
          ]}
        />
        <p className="mt-10 max-w-[680px] text-sm font-light leading-6 text-white/65">
          Izvor: Google Search Console i Google Business Profile, oktobar 2026. Najviše ljudi dolazi preko
          pretraga „stomatolog niš“ i „zubar niš“. Svaki posao i grad su drugačiji, pa je ovo primer, a ne
          obećanje.
        </p>
      </PageSection>

      <PageSection title="Koliko košta izrada sajta" intro="Cene su iste za sve i vidite ih pre nego što nas pozovete.">
        <Reveal className="mt-12">
          <table className="w-full border-collapse text-left text-base font-light">
            <thead className="sr-only">
              <tr>
                <th scope="col">Paket</th>
                <th scope="col">Cena</th>
              </tr>
            </thead>
            <tbody>
              {prices.map((row) => (
                <tr key={row.name} className="border-t border-white/10 align-top">
                  <th scope="row" className="py-5 pr-6 font-normal">
                    <span className="text-xl tracking-[-0.4px]">{row.name}</span>
                    <span className="mt-1 block font-light text-white/65">{row.what}</span>
                  </th>
                  <td className="whitespace-nowrap py-5 text-right text-xl tabular-nums tracking-[-0.4px]">
                    {row.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </PageSection>

      <MadeSection language="sr" />

      <PageSection title="Šta dobijate">
        <Points
          items={[
            {
              title: "Dizajn samo za vas",
              text: "Sajt crtamo prema vašem brendu. Ne krećemo od šablona koji možda koristi i firma preko puta.",
            },
            {
              title: "Sajt koji radi na telefonu",
              text: "Google gleda mobilnu verziju sajta, a gledaju je i vaši kupci. Zato je pravimo jednako pažljivo kao i onu za računar.",
            },
            {
              title: "Pripremu za Google",
              text: "Naslovi, opisi i struktura strana su podešeni. Kod većih sajtova pravimo i plan kako da vas nađu po uslugama.",
            },
            {
              title: "Kontakt formu",
              text: "Upit sa sajta stiže vama na mejl. Forma je spremna istog dana kad i sajt.",
            },
            {
              title: "Panel za izmene",
              text: "U Premium paketu sami menjate tekst, slike i blog, bez programera.",
            },
            {
              title: "Vlasništvo",
              text: "Sajt je vaš. Nema mesečne naknade agenciji. Domen i hosting plaćate direktno firmama koje ih daju.",
            },
          ]}
        />
      </PageSection>

      <PageSection title="Česta pitanja">
        <Questions
          items={[
            {
              question: "Zašto sajt ne košta 200 evra?",
              answer:
                "Može i tako, ako vam odgovara gotov šablon u koji neko ubaci logo i tekst. Kod nas plaćate dizajn i izradu za vaš posao. Ako tek proveravate ideju, krenite od šablona i sačuvajte novac.",
            },
            {
              question: "Ko pravi sajt?",
              answer: (
                <>
                  Veljko Cvetković, izrada i SEO, i Stevan Stojanović, dizajn. Pričate direktno sa nama.{" "}
                  <Link href="/about">Upoznajte tim</Link> (stranica je na engleskom).
                </>
              ),
            },
            {
              question: "Koliko strana mi treba?",
              answer:
                "Ako nudite jednu stvar, dovoljna je jedna. Ako imate više usluga po kojima ljudi pretražuju, svaka treba da ima svoju stranu, jer Google prikazuje strane, a ne firme.",
            },
            {
              question: "Radite li i sa firmama van Niša?",
              answer:
                "Da. U portfoliju su sajtovi firmi iz Srbije, Nemačke, Kenije, Dubaija i Amerike. Dogovor ide mejlom, WhatsApp-om ili pozivom.",
            },
            {
              question: "Možete li da sredite sajt koji već imam?",
              answer: `Da. Za to služi paket sati, od ${euro(hourTiers[0].price)} za ${hourTiers[0].tokens} sati. Pošaljite link i recite šta vas muči.`,
            },
            {
              question: "Da li ću biti prvi na Google-u?",
              answer:
                "To niko ne može pošteno da obeća. Možemo da napravimo sajt koji Google lako čita i strane koje odgovaraju na ono što ljudi traže. Rezultati se vide posle nekoliko nedelja ili meseci.",
            },
          ]}
        />
      </PageSection>
    </PageShell>
  );
}
