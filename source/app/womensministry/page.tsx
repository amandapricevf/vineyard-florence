import type { Metadata } from "next";
import Link from "next/link";
import { InteriorFooter, InteriorHeader, SiteTicker } from "../components/InteriorChrome";
import { PhotoAlbum, type AlbumPhoto } from "../components/PhotoAlbum";
import { MinistryEvents, MinistryFlyer } from "../events/MinistryEvents";
import { churchToday } from "../lib/church-date";
import { contactTopicLink, wowMinistriesUrl } from "../site-data";

export const metadata: Metadata = {
  title: "Women’s Ministry | Vineyard Florence Church",
  description:
    "Rooted in Scripture and prayer, Vineyard Florence’s women’s ministry helps women grow in Christ, disciple one another and serve. Women of Warfare, seasonal events and the Small Beginnings prayer retreat.",
};

/** Event categories in event-data.ts that belong on this page. */
const womensEventCategories = ["Women’s Ministry", "Women Of Warfare"] as const;

/**
 * Photos for the album at the bottom of the page. Put each photo in
 * deploy/images/womens-ministry/ as .webp, add its path to source-assets.json,
 * and list it here: { src, alt, width, height }.
 */
const albumPhotos: AlbumPhoto[] = [
  { src: "/images/womens-ministry/christmas-party-photo-frame-1.webp", width: 898, height: 872, alt: "Two women in Christmas pajamas laugh behind silly photo-booth glasses inside a “Ho Ho Ho! Merry Christmas” frame" },
  { src: "/images/womens-ministry/christmas-party-photo-frame-2.webp", width: 1024, height: 749, alt: "Two smiling women hold up a Santa hat and reindeer antlers inside a “Ho Ho Ho! Merry Christmas” photo frame" },
  { src: "/images/womens-ministry/christmas-party-photo-frame-3.webp", width: 1024, height: 1096, alt: "A smiling woman in a red top and cream cardigan poses inside a “Ho Ho Ho! Merry Christmas” photo frame" },
];

const contactUrl = contactTopicLink("womens-ministry");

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
        </div>
      </section>

      <section className="kids-form-shell info-shell-alt" id="women-of-warfare">
        <div className="kids-form-heading"><span className="section-index">02 — Every Month</span><h2>Women Of<br /><em>Warfare.</em></h2></div>
        <div className="info-body">
          <p>A monthly gathering for worship, prayer and ministry, contending for healing and freedom in Jesus.</p>
          <dl className="info-details">
            <div><dt>Led By</dt><dd>Rachelle Daugherty</dd></div>
            <div><dt>When</dt><dd>Monthly</dd></div>
          </dl>
          <div className="info-actions">
            <a className="text-link" href={wowMinistriesUrl} target="_blank" rel="noreferrer">Visit Women Of Warfare <span aria-hidden="true">↗</span></a>
          </div>
          <MinistryFlyer categories={["Women Of Warfare"]} builtOn={churchToday()} />
        </div>
      </section>

      <section className="kids-form-shell" id="seasonal-events">
        <div className="kids-form-heading"><span className="section-index">03 — Through The Year</span><h2>Seasonal<br /><em>Events.</em></h2></div>
        <div className="info-body">
          <p>Gatherings throughout the year where women can connect, laugh, share a meal and encourage one another.</p>
          <dl className="info-details">
            <div><dt>When</dt><dd>Seasonally throughout the year</dd></div>
          </dl>
          <div className="info-actions">
            <a className="text-link" href="#upcoming">See Upcoming Events <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="kids-form-shell info-shell-alt" id="prayer-retreat">
        <div className="kids-form-heading"><span className="section-index">04 — Prayer Retreat</span><h2>Small<br /><em>Beginnings.</em></h2></div>
        <div className="info-body">
          <p>Time set apart to step away, seek God together and be refreshed in His presence.</p>
          <dl className="info-details">
            <div><dt>Led By</dt><dd>Kathy Hendley</dd></div>
            <div><dt>When</dt><dd>Once or twice a year</dd></div>
          </dl>
          <div className="info-actions">
            <a className="text-link" href={contactUrl}>Ask About The Next Retreat <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="kids-form-shell" id="upcoming">
        <div className="kids-form-heading"><span className="section-index">05 — Upcoming</span><h2>Women’s<br /><em>Events.</em></h2></div>
        <div className="info-body">
          <MinistryEvents
            categories={womensEventCategories}
            builtOn={churchToday()}
            intro="Join us at an upcoming gathering. Tap an event for the details and to register."
            empty="New women’s events are on the way. Check back soon, or connect with us to hear about the next one."
          />
        </div>
      </section>

      <section className="kids-form-shell info-shell-alt photo-album-section" id="photos">
        <div className="kids-form-heading"><span className="section-index">06 — Photos</span><h2>Moments<br /><em>Together.</em></h2></div>
        <div className="info-body">
          <PhotoAlbum photos={albumPhotos} label="Women’s ministry photos" empty="Photos coming soon" />
        </div>
      </section>

      <InteriorFooter />
      <SiteTicker />
    </main>
  );
}
