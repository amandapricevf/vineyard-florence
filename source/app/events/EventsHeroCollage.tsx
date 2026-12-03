"use client";

import { useEffect, useState } from "react";
import { churchToday } from "../lib/church-date";
import { upcomingEvents } from "./event-data";

const cardClasses = ["events-collage-one", "events-collage-two", "events-collage-three"];

/** The next three events that have a picture, as of `today`. */
function collageEvents(today: string) {
  return upcomingEvents(today).filter((event) => event.image).slice(0, cardClasses.length);
}

/**
 * The picture collage at the top of the Events page.
 *
 * It always shows the next three upcoming events that have a flyer, so a past
 * event never lingers here. Like the event list, the site is a static export:
 * the build picks the events as of the day it was built, and the browser
 * picks them again against the real date after the page loads.
 */
export function EventsHeroCollage({ builtOn }: { builtOn: string }) {
  const [today, setToday] = useState(builtOn);

  useEffect(() => {
    setToday(churchToday());
  }, []);

  return (
    <div className="events-hero-collage" aria-hidden="true">
      {collageEvents(today).map((event, index) => (
        <figure className={`events-collage-card ${cardClasses[index]}`} key={`${event.isoDate}-${event.title}`}>
          <img
            src={event.image}
            alt=""
            width={event.imageSize?.width}
            height={event.imageSize?.height}
            decoding="async"
          />
        </figure>
      ))}
      <span className="events-collage-orbit" />
    </div>
  );
}
