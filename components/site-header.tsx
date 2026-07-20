import Image from "next/image";

const booksy = "https://booksy.com/pl-pl/106282_jul-szczepanski-hair-concept_fryzjer_3_warszawa";

export function SiteHeader() {
  return <header className="site-header">
    <div className="header-main shell">
      <a className="brand" href="#start" aria-label="Jul i Szczepański — strona główna"><Image src="/js-logo.jpg" width={112} height={72} alt="Jul i Szczepański" priority /></a>
      <nav className="desktop-nav" aria-label="Główna nawigacja"><a href="#o-nas">O nas</a><a href="#uslugi">Usługi</a><a href="#zespol">Zespół</a><a href="#kontakt">Kontakt</a></nav>
      <a className="button button-small" href={booksy} target="_blank" rel="noreferrer">Umów wizytę <span aria-hidden="true">↗</span></a>
    </div>
    <nav className="mobile-nav" aria-label="Nawigacja sekcji"><a href="#o-nas">O nas</a><a href="#uslugi">Usługi</a><a href="#proces">Wizyta</a><a href="#zespol">Zespół</a><a href="#opinie">Opinie</a><a href="#kontakt">Kontakt</a></nav>
  </header>;
}
