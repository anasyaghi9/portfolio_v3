/** Illustrations for project cards. These are CONCEPT drawings built from each repo's real features — not screenshots. */

const SEATS = (() => {
  const held = new Set([5, 17, 18, 31, 44]);
  const taken = new Set([2, 3, 9, 10, 14, 15, 16, 24, 25, 26, 27, 33, 34, 39, 40, 41, 47, 52, 53, 58]);
  return Array.from({ length: 60 }, (_, i) => (taken.has(i) ? 'x' : held.has(i) ? 'h' : ''));
})();

function Ticketing() {
  return (
    <div className="th">
      <div className="th-bar"><i /><i /><i /><span>POST /seats/24/book/</span></div>
      <div className="th-body">
        <div className="th-stage" />
        <div className="th-seats">
          {SEATS.map((c, i) => <b key={i} className={c} />)}
        </div>
        <div className="th-line"><span>one active booking / seat</span><span><em>201</em> · <em className="w">409</em></span></div>
      </div>
    </div>
  );
}

function Social() {
  return (
    <div className="th">
      <div className="th-bar"><i /><i /><i /><span>/dashboard</span></div>
      <div className="th-body">
        <div className="th-feed">
          {[0, 1, 2].map((i) => (
            <div className="th-post" key={i}>
              <span className="th-av" />
              <div><u /><u style={{ width: `${90 - i * 14}%` }} /></div>
              <small>{140 - i * 37}/140</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Meals() {
  return (
    <div className="th">
      <div className="th-bar"><i /><i /><i /><span>GET /api/meal/1/</span></div>
      <div className="th-body">
        <div className="th-json">
          {'{ '}<span className="k">"title"</span>: <span className="s">"Pizza"</span>,<br />
          {'  '}<span className="k">"no_of_ratings"</span>: <span className="n">3</span>,<br />
          {'  '}<span className="k">"avg_rating"</span>: <span className="n">4.0</span>{' }'}
        </div>
        <div className="th-stars">
          {'★★★★'}<span className="off">★</span><span>token auth · 1–5</span>
        </div>
      </div>
    </div>
  );
}

function Lemon() {
  return (
    <div className="th">
      <div className="th-bar"><i /><i /><i /><span>Menu · Booking</span></div>
      <div className="th-body th-lemon">
        <img src="./images/littlelemon.png" alt="" loading="lazy" decoding="async" width="468" height="128" />
      </div>
    </div>
  );
}

function Generic() {
  return (
    <div className="th" aria-hidden="true">
      <div className="th-bar"><i /><i /><i /><span>PORTFOLIO / PROJECT</span></div>
      <div className="th-body" style={{ display: 'grid', placeItems: 'center', color: 'var(--lime)', letterSpacing: '.22em', fontSize: 13 }}>PROJECT</div>
    </div>
  );
}

const MAP = { generic: Generic, ticketing: Ticketing, social: Social, meals: Meals, lemon: Lemon };

export default function ProjectThumb({ kind }) {
  const C = MAP[kind] ?? Generic;
  return <C />;
}
