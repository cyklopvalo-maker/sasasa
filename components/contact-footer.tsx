import Image from "next/image";

const booksy = "https://booksy.com/pl-pl/106282_jul-szczepanski-hair-concept_fryzjer_3_warszawa";
const maps = "https://www.google.com/maps/search/?api=1&query=Budy+5B+01-459+Warszawa";

export function ContactFooter() {
  return <>
    <section className="booking"><div className="shell booking-inner"><div><p>Rezerwacja online · 24/7</p><h2>Umów wizytę na Booksy</h2><span>Wybierz stylistę, usługę i dogodny termin — bez telefonu i czekania.</span></div><a className="button button-light" href={booksy} target="_blank" rel="noreferrer">Otwórz Booksy ↗</a></div></section>
    <section className="section contact" id="kontakt"><div className="shell contact-grid"><div><p className="eyebrow"><span>06</span> Kontakt</p><h2>Salon na Bemowie</h2><p className="lead">Budy 5B, lokal U1 · 01-459 Warszawa. Parking przy salonie, płatność kartą i Wi-Fi.</p><dl><div><dt>Adres</dt><dd>Budy 5B, lokal U1<br />01-459 Warszawa</dd></div><div><dt>Godziny</dt><dd>Pon.–Pt. 10:00–20:00<br />Sob. 09:00–17:00</dd></div><div><dt>Kontakt</dt><dd><a href="tel:+48784837000">+48 784 837 000</a><br /><a href="https://www.instagram.com/szczepanski.hair.concept" target="_blank" rel="noreferrer">Instagram</a></dd></div></dl><div className="contact-actions"><a className="button" href={maps} target="_blank" rel="noreferrer">Wyznacz trasę ↗</a><a className="text-link" href={booksy} target="_blank" rel="noreferrer">Rezerwacja online ↗</a></div></div><figure className="contact-photo"><Image src="/salon-wnetrze.jpg" width={900} height={1200} sizes="(max-width: 900px) 100vw, 50vw" alt="Wnętrze salonu Jul i Szczepański na Bemowie" /></figure></div></section>
    <footer className="footer"><div className="shell footer-grid"><div><strong>JUL &amp; SZCZEPAŃSKI</strong><span>HAIR CONCEPT · WARSZAWA</span></div><nav aria-label="Media społecznościowe"><a href="https://www.instagram.com/szczepanski.hair.concept" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com/625530624257920" target="_blank" rel="noreferrer">Facebook</a><a href={booksy} target="_blank" rel="noreferrer">Booksy</a></nav><p>© {new Date().getFullYear()} Jul&amp;Szczepański Hair Concept</p></div></footer>
  </>;
}
