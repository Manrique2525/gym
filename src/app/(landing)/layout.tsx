import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="contenido">{children}</main>
      <Footer />
    </>
  );
}
