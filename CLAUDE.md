# Vineyard Florence website: working rules

## Publishing

- `main` is the live site. Netlify publishes every push to `main` to
  https://vineyardflorence.church within about a minute.
- **Never push or merge to `main` without asking first.** Commit to the working
  branch, show screenshots of the change, and merge only when told to.
- Build with `npm run build` from the repo root. It rebuilds the `deploy` folder;
  commit that along with the source change.

## Events: post once, show everywhere

Every dated event lives in one list: `source/app/events/event-data.ts`.
Pages never keep their own copies of events. They read from that list, so an
event always shows the same details, flyer and links wherever it appears.

| Where it shows | Which events |
|---|---|
| Events page (`/eventspage`) | every upcoming event |
| Events page collage and "Next up" spot | the next upcoming events, chosen automatically |
| Women's Ministry page (`/womensministry`) | `category` "Women’s Ministry" or "Women Of Warfare" |
| Men of Courage page (`/mensministry`) | `category` "Men of Courage" |

Past events drop off every page automatically the day after they end
(`endDate`, or `isoDate` for a one-day event). Never delete them by hand.

### When someone asks to post an event for a ministry

1. Add **one** entry to `churchEvents` in `event-data.ts`, with the ministry's
   exact `category` from the table above. That alone puts it on the ministry's
   page and on the Events page.
2. Put the flyer in `deploy/images/events/` as `.webp` (about 1024px wide) and
   add its path to `source-assets.json`. Set `imageSize` to its real pixel size.
3. Never add an event to a ministry page's own file.
4. Ask for anything missing, rather than guessing:
   - ministry
   - title
   - date and time (and end date for a multi-day event)
   - location, if it isn't the church
   - description
   - registration or info link, and the button label
   - flyer image
   If a link isn't available yet, use the ministry's contact form
   (`contactTopicLink(...)`) and say so.
5. Check the weekday for the date. Build, then screenshot both the Events page
   and the ministry page.

### Adding a new ministry page

Give it its own `category`. List upcoming events on the page with
`<MinistryEvents categories={[...]} builtOn={churchToday()} intro="..." empty="..." />`
(`source/app/events/MinistryEvents.tsx`), and add the page to the table above.
