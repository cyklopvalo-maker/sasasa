import Image from "next/image";
import { ContactFooter } from "@/components/contact-footer";
import { ServicesAndProcess, TeamAndReviews } from "@/components/content-sections";
import { SiteHeader } from "@/components/site-header";

const booksy = "https://booksy.com/pl-pl/106282_jul-szczepanski-hair-concept_fryzjer_3_warszawa";

export default function Home() {
  return <>
    <SiteHeader />
    <main id="start">
      <section className="hero"><div className="shell hero-grid"><div className="hero-copy"><p className="eyebrow"><span>Warszawa</span> Bemowo</p><h1>Włosy, które<br /><em>czują się Tobą.</em></h1><p className="hero-lead">Kameralny salon, precyzyjne koloryzacje i spokojna konsultacja bez pośpiechu. Piękny efekt zaczyna się od dobrego planu.</p><div className="hero-actions"><a className="button" href={booksy} target="_blank" rel="noreferrer">Umów wizytę ↗</a><a className="text-link" href="#uslugi">Zobacz usługi ↓</a></div><div className="hero-proof"><strong>5.0</strong><span className="stars" aria-label="5 na 5 gwiazdek">★★★★★</span><small>1198 opinii · Booksy</small></div></div><figure className="hero-media"><video src="/hero-video.mp4" poster="/og-image.jpg" autoPlay loop muted playsInline aria-label="Film prezentujący salon Jul i Szczepański" /><figcaption><span>Hair Concept</span><span>Bemowo</span></figcaption></figure></div></section>
      <div className="ticker" aria-hidden="true"><span>Air Touch · Blond · Balejaż · Sombre · Metamorfozy · Strzyżenia · Pielęgnacja</span></div>
      <section className="section story" id="o-nas"><div className="shell story-grid"><figure className="story-photo"><Image src="/salon-wnetrze.jpg" fill sizes="(max-width: 800px) 100vw, 48vw" alt="Eleganckie wnętrze salonu Jul i Szczepański" /></figure><div className="story-copy"><p className="eyebrow"><span>01</span> O nas</p><h2>Dwa fotele.<br /><em>Jeden standard.</em></h2><p>Jul&amp;Szczepański Hair Concept to miejsce stworzone z pasji, przyjaźni i miłości do piękna. Za marką stoją Julita Jul i Jakub Szczepański.</p><p>Wierzymy, że piękne włosy to nie tylko perfekcyjna technika, ale przede wszystkim emocje, zaufanie i atmosfera, w której możesz poczuć się swobodnie.</p><blockquote>Stawiamy na dbałość o detale, wyczucie niuansów i indywidualne podejście.</blockquote><ul><li>Koloryzacje, blond, sombre i balejaż</li><li>Konsultacja i wycena przed zabiegiem</li><li>Kameralna, spokojna atmosfera</li></ul></div></div></section>
      <ServicesAndProcess />
      <TeamAndReviews />
      <ContactFooter />
    </main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context":"https://schema.org", "@type":"HairSalon", name:"Jul&Szczepański Hair Concept", url:"https://jul-szczepanski.pl", address:{"@type":"PostalAddress",streetAddress:"Budy 5B, lokal U1",addressLocality:"Warszawa",postalCode:"01-459",addressCountry:"PL"}, aggregateRating:{"@type":"AggregateRating",ratingValue:"5.0",reviewCount:"1198"}, openingHours:["Mo-Fr 10:00-20:00","Sa 09:00-17:00"] }) }} />
  </>;
}
