"use client";

import Image from "next/image";
import Link from "next/link";
import posthog from "posthog-js";
import type { EventItem } from "@/lib/constants";

interface EventCardProps {
  event: EventItem;
}

const EventCard = ({ event }: EventCardProps) => {
  const handleDetailsClick = () => {
    posthog.capture("event_details_viewed", {
      event_id: event.id,
      event_category: event.category,
    });
  };

  return (
    <article id="event-card" className="rounded-[16px] border border-dark-200 bg-dark-100 p-3 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
      <Image
        src={event.image}
        alt={event.title}
        width={600}
        height={220}
        className="poster h-[220px] object-cover"
      />

      <div className="mt-3 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
            {event.category}
          </span>
          <span className="text-xs text-light-200">{event.date}</span>
        </div>

        <h3 className="title">{event.title}</h3>
        <p>{event.description}</p>

        <div className="datetime">
          <div>
            <span>🕒</span>
            <span>{event.time}</span>
          </div>
          <div>
            <span>📍</span>
            <span>{event.location}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {event.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-light-200">
              {tag}
            </span>
          ))}
        </div>

        <Link
          href="#"
          onClick={handleDetailsClick}
          className="mt-2 inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-cyan-300"
        >
          View Details
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
};

export default EventCard;
