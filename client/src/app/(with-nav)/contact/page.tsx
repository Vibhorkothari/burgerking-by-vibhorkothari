import Link from "next/link";
import { getSiteConfig } from "@/config";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  const { brand } = getSiteConfig();

  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center gap-10 px-6 py-8">
      <div className="space-y-3 text-center">
        <h1 className="text-balance font-modak text-red text-[clamp(2rem,5vw,3.5rem)] uppercase leading-[0.9]">
          Talk with {brand.name}
        </h1>
        <p className="font-mouse-memoirs text60 text-black/75">
          Messages are stored in MongoDB by the Node API.{" "}
          <Link href="/" className="text-red underline underline-offset-4">
            Back to the scroll story
          </Link>
          .
        </p>
      </div>
      <ContactForm />
    </main>
  );
}
