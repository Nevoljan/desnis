import Link from "next/link";
import { Reveal } from "./Reveal";
import { ClientCard } from "./ServicePage";
import { client } from "@/lib/work";

/** Client cards with a caption: what the company does and what its site does. */
export function WorkGrid({ names }: { names: string[] }) {
  return (
    <Reveal className="mt-12 grid gap-x-4 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
      {names.map((name) => {
        const { place, about, site, built, slug } = client(name);
        return (
          <div key={name}>
            <ClientCard
              name={name}
              className="w-full"
              sizes="(min-width: 1280px) 278px, (min-width: 640px) 50vw, 100vw"
            />
            <h3 className="mt-5 text-xl tracking-[-0.4px]">{name}</h3>
            {place && <p className="mt-1 text-sm font-light text-white/65">{place}</p>}
            {built && <p className="mt-1 text-sm">{built}</p>}
            <p className="mt-3 text-base font-light leading-6 text-white/65">
              {about} {site}
            </p>
            {slug && (
              <Link
                href={`/work/${slug}`}
                className="mt-3 inline-block text-base underline underline-offset-4 transition-colors hover:text-accent"
              >
                Read about the project<span className="sr-only">: {name}</span>
              </Link>
            )}
          </div>
        );
      })}
    </Reveal>
  );
}
