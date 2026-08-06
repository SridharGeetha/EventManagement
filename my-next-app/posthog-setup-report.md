# PostHog setup report

PostHog browser analytics was installed and initialized for the Next.js App Router app, with two catalog interaction events, browser exception autocapture, and a starter dashboard.

## What was installed and initialized

- Installed `posthog-js` with npm; `package.json` and `package-lock.json` were updated. No `posthog-node` package was added because the app has no server-side routes or event-sending code.
- Initialized the browser SDK once in `instrumentation-client.ts` using `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST`. The initialization includes `defaults: "2026-01-30"` and is guarded so production can boot without configuration; development reports a missing variable by name.
- The real environment values were set locally in `.env` through the wizard, and the required variable names are documented in `.env.example`.
- The app has no CSP configuration identified by the integration run, so no CSP changes were made.

## Events instrumented

These events are defined in `.posthog-wizard-cache/.posthog-events.json` and are sent from client-side action handlers. The run verified that the capture calls are present in the listed files; it did **not** observe events arriving in PostHog.

| Event | What it measures | File |
|---|---|---|
| `event_catalog_explored` | A visitor selects the primary action to jump to the event catalog. | `component/ExploreBtn.tsx` |
| `event_details_viewed` | A visitor selects an event card’s details action; includes non-PII `event_id` and `event_category` properties. | `component/EventCard.tsx` |

`event_details_viewed` currently tracks the click on a placeholder `href="#"`; actual event-detail navigation/content does not yet exist.

## User identification

Identification was skipped. The repository inspection found no authentication, registration, persisted user state, API route, or stable user identifier. The two events are intentionally personless rather than using invented identifiers or PII. If authentication is added later, identify a stable authenticated user after login and on refresh when already logged in, and reset on logout.

## Error tracking

`instrumentation-client.ts` enables `capture_exceptions: true`, which configures browser exception autocapture for uncaught errors and unhandled rejections. No manual error boundary or `captureException` call was added. The run verified the configuration is present, but did not trigger an exception or observe an error arriving in PostHog.

## Dashboard

[Analytics basics (wizard)](https://us.posthog.com/project/536864/dashboard/1936140)

The dashboard contains three tagged insights: daily catalog explorations, event detail views broken down by `event_category`, and an ordered catalog engagement funnel. The dashboard and tiles were created successfully; they may remain empty until the app sends its first events.

## Verification and conflicts

- `npm install` completed successfully and dependencies were current.
- `npm run build` passed, including TypeScript checking and static-page generation.
- `npm run lint` completed with zero errors. It reported one non-blocking, pre-existing `@next/next/no-img-element` warning in `component/ExploreBtn.tsx` for the existing `<img>` element.
- The run did not verify event delivery, session traffic, or error delivery. A passing build proves the code compiles; it does not prove events flow.
- No integration build conflict remains. The only reported conflict is the full, non-blocking lint warning described above.

## Before you merge

- [ ] Run the app in a real browser, select Explore Event, and select View Details; confirm `event_catalog_explored` and `event_details_viewed` arrive in PostHog. Inspect `component/ExploreBtn.tsx` and `component/EventCard.tsx` at their click handlers.
- [ ] Confirm `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` are configured in every deployment environment, not only local `.env`; check `.env.example` and `instrumentation-client.ts`.
- [ ] Run the full production build and fix any lint or type errors introduced by the generated integration; the wizard already ran `npm run build`, and lint had only the pre-existing warning at `component/ExploreBtn.tsx`.
- [ ] Run the test suite; instrumented call sites may require updated mocks or fixtures.
- [ ] If the app later adds authentication, wire stable-user `identify` and logout `reset` at that boundary; the current absence of such a boundary is documented by the identify step.
