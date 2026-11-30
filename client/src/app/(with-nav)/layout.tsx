import Navbar from "@/components/Navbar";

export default function WithNavLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-beige pb-16 pt-32 text-black/90 md:pt-36">
        {children}
      </div>
    </>
  );
}
