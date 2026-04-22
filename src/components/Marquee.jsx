import './Marquee.css';

const row1 = 'WEDDINGS ✦ CORPORATE EVENTS ✦ DJ NIGHTS ✦ BIRTHDAYS ✦ COLLEGE FESTS ✦ VIP EXPERIENCES ✦ GALAS ✦ PRIVATE PARTIES ✦ ';
const row2 = '✦ ALL OVER KARNATAKA ✦ EVERY OCCASION ✦ EVERY BUDGET ✦ FLAWLESS EXECUTION ✦ LUXURY TOUCH ✦ PREMIUM EXPERIENCE ✦ ';

export default function MarqueeTicker() {
  return (
    <div className="marquee-wrap" aria-hidden="true">
      {/* Strip 1 — scrolls left, serif italic gold */}
      <div className="marquee-strip marquee-strip--1">
        <div className="marquee-track marquee-track--left">
          <span className="marquee-content marquee-content--serif">{row1}{row1}</span>
        </div>
      </div>

      {/* Strip 2 — scrolls right, sans muted */}
      <div className="marquee-strip marquee-strip--2">
        <div className="marquee-track marquee-track--right">
          <span className="marquee-content marquee-content--sans">{row2}{row2}</span>
        </div>
      </div>
    </div>
  );
}
