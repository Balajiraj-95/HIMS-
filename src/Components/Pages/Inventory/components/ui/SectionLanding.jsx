import PageHead from './PageHead';
import KpiCard from './KpiCard';
import LandingCard from './LandingCard';

/**
 * @param {string} title
 * @param {string} subtitle
 * @param {Array<{label:string,value:string|number,delta?:string,tone?:string}>} kpis
 * @param {Array<{icon:string,title:string,desc:string,meta?:string,to:string}>} cards
 */
export default function SectionLanding({ title, subtitle, kpis = [], cards = [] }) {
  return (
    <div>
      <PageHead title={title} subtitle={subtitle} />
      {kpis.length ? (
        <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {kpis.map((k, i) => (
            <KpiCard key={i} {...k} />
          ))}
        </div>
      ) : null}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <LandingCard key={c.to} {...c} />
        ))}
      </div>
    </div>
  );
}
