import "./lab.css";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { BackToTop, Loader, RevealEffects } from "../components/Effects";
import MatrixRain from "../components/MatrixRain";

export const metadata = {
  title: "Sejjwal Yadav | Entry-Level Cybersecurity Analyst",
  description: "Cybersecurity portfolio featuring academic lab experience, an educational SSH log analyzer, and a Rust file-type identification utility.",
  icons: { icon: "/logo.svg" },
  openGraph: { title: "Sejjwal Yadav | Cybersecurity Analyst", description: "Cybersecurity lab experience and educational security projects.", type: "website" },
};
export const viewport = { themeColor: "#070a08", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Loader />
        <MatrixRain />
        <div className="scanlines" />
        <main>
          <Header />
          {children}
          <Footer />
        </main>
        <BackToTop />
        <RevealEffects />
      </body>
    </html>
  );
}
