import type { Metadata } from "next";
import Link from "next/link";
import { InteriorFooter, InteriorHeader, SiteTicker } from "../components/InteriorChrome";
import { MinistryEvents } from "../events/MinistryEvents";
import { churchLocation } from "../ministries/recovery-groups";
import { churchToday } from "../lib/church-date";
import { contactTopicLink, menOfCourageBreakfastUrl } from "../site-data";

export const metadata: Metadata = {
  title: "Men Of Courage | Vineyard Florence Church",
  description:
    "Men of Courage is the men’s ministry of Vineyard Florence: a monthly breakfast on the first Saturday at 9:00 AM and events throughout the year for men ages 16 and up.",
};

/** Event categories in event-data.ts that belong on this page. */
const mensEventCategories = ["Men of Courage"] as const;

const contactUrl = contactTopicLink("men-of-courage");

export default function MensMinistryPage() {
  return (
    <main className="interior-page kids-form-page info-page recovery-page" id="top">
      <InteriorHeader />
      <section className="kids-form-hero">
        <p className="eyebrow light">Men’s Ministry</p>
        <h1>Men Of<br /><em>Courage.</em></h1>
        <p>Brotherhood, biblical truth and real friendship for men ages 16 and up.</p>
        <Link className="text-link light" href="/ministries#men">← Back To Ministries</Link>
      </section>

      <section className="kids-form-shell">
        <div className="kids-form-heading"><span className="section-index">01 — About</span><h2>Stronger<br /><em>Together.</em></h2></div>
        <div className="info-body">
          <p>Men of Courage is the men’s ministry of Vineyard Florence. We gather men to grow in Christ, build real brotherhood and live with courage at home, at work and in our community.</p>
          <p>Through a monthly breakfast and events throughout the year, we sharpen one another, pray for one another and point other men to Jesus. Whether you attend Vineyard Florence or not, you are welcome—so bring a friend.</p>
          <dl className="info-details">
            <div><dt>Led By</dt><dd>Pete Hendley and Chris Cousin</dd></div>
            <div><dt>Who</dt><dd>Men ages 16 and up</dd></div>
          </dl>
          <div className="info-actions">
            <a className="button button-dark" href={contactUrl}>Connect With Men Of Courage <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="kids-form-shell info-shell-alt">
        <div className="kids-form-heading"><span className="section-index">02 — Every Month</span><h2>Men Of Courage<br /><em>Breakfast.</em></h2></div>
        <div className="info-body">
          <p>A hearty breakfast and a meaningful time of fellowship, connection and community.</p>
          <dl className="info-details">
            <div><dt>When</dt><dd>The first Saturday of each month · 9:00 AM</dd></div>
            <div><dt>Where</dt><dd>{churchLocation}</dd></div>
          </dl>
          <div className="info-actions">
            <a className="button button-dark" href={menOfCourageBreakfastUrl} target="_blank" rel="noreferrer">Register For Breakfast <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="kids-form-shell" id="upcoming">
        <div className="kids-form-heading"><span className="section-index">03 — Upcoming</span><h2>Men’s<br /><em>Events.</em></h2></div>
        <div className="info-body">
          <MinistryEvents
            categories={mensEventCategories}
            builtOn={churchToday()}
            intro="Breakfasts, camps and gatherings coming up for men. Tap an event for the details and to register."
            empty="New men’s events are on the way. Check back soon, or connect with us to hear about the next one."
          />
        </div>
      </section>

      <InteriorFooter />
      <SiteTicker />
    </main>
  );
}
