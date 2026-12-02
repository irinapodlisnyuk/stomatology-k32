import Hero from "@/components/Hero/Hero";
import ScrollReveal from "@/components/HomePage/Scroll-reveal/ScrollReveal";
import About from "@/components/HomePage/AboutSection/About";
import Services from "@/components/HomePage/Service/Services";
import Teams from "@/components/HomePage/Teams/Teams";
import { Metadata } from "next";
import ContactComponent from "@/components/HomePage/Contact/ContactComponent";
import dynamic from "next/dynamic";
import Questions from "@/components/HomePage/Questions/QuestionsWrapper";

const Blog = dynamic(
  () => import("@/components/HomePage/Blog/Blog").then((mod) => mod.Blog),
  {
    ssr: true,
  },
);

export const metadata: Metadata = {
  title:
    "Стоматология в Кабардинке | Клиника экспертного лечения зубов «Клиника +32»",
  description:
    "Профессиональное лечение зубов, имплантация и протезирование без боли. Прием ведут врачи со стажем от 10 лет.",
  keywords: [
    "стоматология Геленджик",
    "стоматология Кабардинка",
    "лечение зубов",
  ],
  verification: {
    yandex: "88f21967427add03",
     google: "TBQDBUv-eJX4YFVSF_qamtSAHNzv4uS3vRSnEaQ29cs",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};

export default function HomePage() {
  return (
    <>
      <Hero
        title="Добро пожаловать в&nbsp;К+32"
        subtitle="Заботимся о&nbsp;здоровье и&nbsp;красоте ваших зубов на&nbsp;каждом этапе."
        text="Мы&nbsp;знаем, что поход к&nbsp;стоматологу часто вызывает волнение. Поэтому в К+32 делаем упор на&nbsp;комфорт..."
        showButton={true}
        pageType="home"
      />
      <ScrollReveal>
        <About />
      </ScrollReveal>

      <ScrollReveal>
        <Services />
      </ScrollReveal>

      <ScrollReveal>
        <Teams />
      </ScrollReveal>

      <ScrollReveal>
        <Questions />
      </ScrollReveal>

      <ScrollReveal>
        <ContactComponent />
      </ScrollReveal>

      <ScrollReveal>
        <Blog />
      </ScrollReveal>
    </>
  );
}
