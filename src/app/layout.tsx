import "@/assets/styles/main.scss";

import Footer from "@/components/Footer/Footer";
import HeaderComponent from "@/components/Header/Header";
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop";
import { Providers } from "@/components/context/Providers";
import { LayoutModals } from "@/components/context/LayoutModals"; // Импортируем модалки
import { manrope, montserrat, poppins } from "@/assets/styles/fonts";
import SnowPromoModal from "@/components/Snow/SnowfallCanvas";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${montserrat.variable} ${poppins.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/image/hero/hero-mob.webp"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
      </head>
      <body>
        <Providers>
          <div className="root-wrapper">
            <HeaderComponent />
            <main>{children}</main>

            <Footer />
          </div>
          <ScrollToTop />
          <LayoutModals />
          <SnowPromoModal />
        </Providers>
      </body>
    </html>
  );
}
