import type { Metadata } from "next";
import Link from "next/link";
import { InteriorFooter, InteriorHeader, SiteTicker } from "../components/InteriorChrome";
import { MinistryEvents } from "../events/MinistryEvents";
import { churchToday } from "../lib/church-date";
import { contactTopicLink, wowMinistriesUrl } from "../site-data";

export const metadata: Metadata = {
  title: "Women’s Ministry | Vineyard Florence Church",
  description:
    "Rooted in Scripture and prayer, Vineyard Florence’s women’s ministry helps women grow in Christ, disciple one another and serve. Seasonal events, Women of Warfare and prayer retreats.",
};

/** Event categories in event-data.ts that belong on this page. */
const womensEventCategories = ["Women’s Ministry", "Women Of Warfare"] as const;

const contactUrl = contactTopicLink("womens-ministry");

type Sphere = {
  title: string;
  copy: string;
  leader: string;
  when: string;
  link: { label: string; href: string; external: boolean };
};

const spheres: Sphere[] = [
  {
    title: "Seasonal Events",
    copy: "Gatherings throughout the year where women can connect, laugh, share a meal and encourage one another.",
    leader: "Colena Weldon and her team",
    when: "Seasonally throughout the year",
    link: { label: "See Upcoming Events", href: "#upcoming", external: false },
  },
  {
    title: "Women Of Warfare",
    copy: "A monthly gathering for worship, prayer and ministry, contending for healing and freedom in Jesus.",
    leader: "Rachelle Daugherty",
    when: "Monthly",
    link: { label: "Visit Women Of Warfare", href: wowMinistriesUrl, external: true },
  },
  {
    title: "Prayer Retreats",
    copy: "Time set apart to step away, seek God together and be refreshed in His presence.",
    leader: "Kathy Hendley",
    when: "Once or twice a year",
    link: { label: "Ask About The Next Retreat", href: contactUrl, external: false },
  },
];

export default function WomensMinistryPage() {
  return (
    <main className="interior-page kids-form-page info-page recovery-page" id="top">
      <InteriorHeader />
      <section className="kids-form-hero">
        <p className="eyebrow light">Women’s Ministry</p>
        <h1>Rooted<br /><em>Together.</em></h1>
        <p>Helping women grow in Christ, disciple one another and point others to Jesus.</p>
        <Link className="text-link light" href="/ministries#women">← Back To Ministries</Link>
      </section>

      <section className="kids-form-shell">
        <div className="kids-form-heading"><span className="section-index">01 — About</span><h2>Grow, Disciple<br /><em>And Serve.</em></h2></div>
        <div className="info-body">
          <p>Rooted in Scripture and prayer, our women’s ministry exists to help women grow in Christ, disciple one another across generations and use their gifts to serve our church and our neighbors.</p>
          <p>From seasonal events and hands-on care to powerful gatherings and prayer retreats, we are here to encourage one another and point others to Jesus.</p>
          <div className="info-actions">
            <a className="button button-dark" href={contactUrl}>Connect With Women’s Ministry <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="kids-form-shell info-shell-alt">
        <div className="kids-form-heading"><span className="section-index">02 — Ways To Connect</span><h2>Three Ways<br /><em>To Gather.</em></h2></div>
        <div className="info-body">
          {spheres.map((sphere) => (
            <div className="freedom-resource-group" key={sphere.title}>
              <h3>{sphere.title}</h3>
              <p>{sphere.copy}</p>
              <dl className="info-details">
                <div><dt>Led By</dt><dd>{sphere.leader}</dd></div>
                <div><dt>When</dt><dd>{sphere.when}</dd></div>
              </dl>
              <div className="info-actions">
                {sphere.link.external
                  ? <a className="text-link" href={sphere.link.href} target="_blank" rel="noreferrer">{sphere.link.label} <span aria-hidden="true">↗</span></a>
                  : <a className="text-link" href={sphere.link.href}>{sphere.link.label} <span aria-hidden="true">→</span></a>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="kids-form-shell" id="upcoming">
        <div className="kids-form-heading"><span className="section-index">03 — Upcoming</span><h2>Women’s<br /><em>Events.</em></h2></div>
        <div className="info-body">
          <MinistryEvents
            categories={womensEventCategories}
            builtOn={churchToday()}
            intro="Join us at an upcoming gathering. Tap an event for the details and to register."
            empty="New women’s events are on the way. Check back soon, or connect with us to hear about the next one."
          />
        </div>
      </section>

      <InteriorFooter />
      <SiteTicker />
    </main>
  );
}
