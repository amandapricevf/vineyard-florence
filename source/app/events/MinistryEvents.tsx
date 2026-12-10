"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { churchToday } from "../lib/church-date";
import { eventAnchor, upcomingEvents } from "./event-data";
import { eventsUrl } from "../site-data";

/**
 * Upcoming events for one ministry, taken from the main events list in
 * `event-data.ts`. An event belongs to a ministry by its `category`, so adding
 * an event there is enough for it to show on the ministry's page too, and it
 * drops off here the day after it ends, just as it does on the Events page.
 */
export function MinistryEvents({ categories, builtOn, intro, empty }: {
  categories: readonly string[];
  builtOn: string;
  /** Shown above the list only when there are events to list. */
  intro: string;
  empty: string;
}) {
  const [today, setToday] = useState(builtOn);

  useEffect(() => {
    setToday(churchToday());
  }, []);

  const events = upcomingEvents(today).filter((event) => categories.includes(event.category));

  if (events.length === 0) return <p className="info-callout">{empty}</p>;

  return (
    <>
    <p>{intro}</p>
    <ul className="recovery-others">
      {events.map((event) => (
        <li key={`${event.isoDate}-${event.title}`}>
          <Link className={event.image ? "has-flyer" : undefined} href={`${eventsUrl}#${eventAnchor(event)}`}>
            {event.image && (
              <img
                className="ministry-event-flyer"
                src={event.image}
                alt={event.alt ?? ""}
                width={event.imageSize?.width}
                height={event.imageSize?.height}
                loading="lazy"
                decoding="async"
              />
            )}
            <strong>{event.title}</strong>
            <span>{event.schedule}</span>
            <b aria-hidden="true">→</b>
          </Link>
        </li>
      ))}
    </ul>
    </>
  );
}

/**
 * The flyer for a ministry's next upcoming event that has one, linking to the
 * event on the Events page. It changes by itself when that event has passed,
 * and shows nothing when no upcoming event has a flyer.
 */
export function MinistryFlyer({ categories, builtOn }: {
  categories: readonly string[];
  builtOn: string;
}) {
  const [today, setToday] = useState(builtOn);

  useEffect(() => {
    setToday(churchToday());
  }, []);

  const event = upcomingEvents(today).find((item) => item.image && categories.includes(item.category));
  if (!event) return null;

  return (
    <figure className="ministry-flyer">
      <Link href={`${eventsUrl}#${eventAnchor(event)}`}>
        <img
          src={event.image}
          alt={event.alt ?? event.title}
          width={event.imageSize?.width}
          height={event.imageSize?.height}
          decoding="async"
        />
      </Link>
      <figcaption>Next up: <Link href={`${eventsUrl}#${eventAnchor(event)}`}>{event.title}</Link> · {event.schedule}</figcaption>
    </figure>
  );
}
