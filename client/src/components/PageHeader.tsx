import Link from "next/link";

export default function PageHeader({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
      <p className="font-mouse-memoirs text-sm uppercase tracking-[0.28em] text-mustard-dark">
        {kicker}
      </p>
      <h1 className="text-balance font-modak text-[clamp(2.15rem,5vw,3.8rem)] uppercase leading-[0.9] text-red">
        {title}
      </h1>
      <p className="max-w-xl font-mouse-memoirs text-xl leading-snug text-dark-red/80 md:text-2xl">
        {lede}
      </p>
      <Link
        href="/"
        className="font-mouse-memoirs text-lg text-red underline decoration-red/30 underline-offset-4 transition hover:decoration-red"
      >
        Back home
      </Link>
    </header>
  );
}
