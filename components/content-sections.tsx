const booksy = "https://booksy.com/pl-pl/106282_jul-szczepanski-hair-concept_fryzjer_3_warszawa";

const services = [
  ["01", "Air Touch", "Technika rozjaśniania z naturalną bazą i miękkim odrostem. Delikatne przejście i efekt, który pięknie odrasta.", "od 750 zł", "4–5,5 h"],
  ["02", "Sombre / Balejaż", "Miękkie przejścia koloru dopasowane do Twojej bazy, urody i kondycji włosów.", "wycena w salonie", "indywidualnie"],
  ["03", "Dekoloryzacja", "Bezpieczne wyjście z ciemnego koloru, poprzedzone konsultacją i oceną możliwości włosów.", "wycena w salonie", "indywidualnie"],
  ["04", "Strzyżenie", "Precyzyjne strzyżenie damskie lub męskie z doborem formy i codziennej pielęgnacji.", "od 100 zł", "1–1,5 h"],
];
const steps = [
  ["Konsultacja", "Oglądamy włosy, słuchamy oczekiwań i sprawdzamy, jaki efekt ma sens na Twojej bazie."],
  ["Plan i wycena", "Ustalamy technikę, czas oraz cenę przed rozpoczęciem pracy — bez niespodzianek."],
  ["Zabieg", "Pracujemy spokojnie i dokładnie, bez skracania etapów i przypadkowych decyzji."],
  ["Pielęgnacja i finisz", "Kończymy pielęgnacją, stylizacją i prostymi wskazówkami do domu."],
];

export function ServicesAndProcess() {
  return <>
    <section className="section services" id="uslugi"><div className="shell"><p className="eyebrow"><span>02</span> Usługi</p><div className="section-heading"><h2>Cennik</h2><p>Podane kwoty są orientacyjne. Dokładną wycenę otrzymasz przed zabiegiem — zależy ona od długości, gęstości i stanu włosów.</p></div><div className="service-grid">{services.map(([n,name,desc,price,time]) => <article className="service-card" key={name}><span className="number">{n}</span><h3>{name}</h3><p>{desc}</p><footer><strong>{price}</strong><span>{time}</span></footer></article>)}</div><a className="text-link" href={booksy} target="_blank" rel="noreferrer">Pełny cennik i terminy na Booksy <span aria-hidden="true">↗</span></a></div></section>
    <section className="section process" id="proces"><div className="shell"><p className="eyebrow"><span>03</span> Wizyta</p><div className="section-heading"><h2>Jak to u nas <em>wygląda</em></h2><p>Cztery spokojne etapy, zawsze w tej samej kolejności.</p></div><ol className="process-grid">{steps.map(([name,desc], i) => <li key={name}><span>0{i+1}</span><h3>{name}</h3><p>{desc}</p></li>)}</ol></div></section>
  </>;
}

export function TeamAndReviews() {
  return <>
    <section className="section team" id="zespol"><div className="shell"><p className="eyebrow"><span>04</span> Zespół</p><div className="section-heading"><h2>Julita <em>i Jakub</em></h2><p>Na Booksy możesz wybrać stylistę albo pierwszy wolny termin.</p></div><div className="team-grid"><article><div className="team-number">01</div><p className="role">Stylistka · blond</p><h3>Julita Jul</h3><p>Specjalizuje się w koloryzacji, szczególnie w blondach, oraz w strzyżeniach damskich i męskich.</p><a className="text-link" href={booksy} target="_blank" rel="noreferrer">Umów wizytę z Julitą ↗</a></article><article><div className="team-number">02</div><p className="role">Stylista · koloryzacja</p><h3>Jakub Szczepański</h3><p>Specjalizuje się w zaawansowanych koloryzacjach, metamorfozach oraz nowoczesnych strzyżeniach.</p><a className="text-link" href={booksy} target="_blank" rel="noreferrer">Umów wizytę z Jakubem ↗</a></article></div></div></section>
    <section className="section reviews" id="opinie"><div className="shell review-layout"><div><p className="eyebrow light"><span>05</span> Opinie</p><h2>Zaufanie budowane <em>wizytę po wizycie</em></h2></div><div className="rating"><strong>5.0</strong><span className="stars" aria-label="5 na 5 gwiazdek">★★★★★</span><p>1198 potwierdzonych opinii na Booksy</p><a className="button button-light" href={booksy} target="_blank" rel="noreferrer">Sprawdź opinie ↗</a></div></div></section>
  </>;
}
