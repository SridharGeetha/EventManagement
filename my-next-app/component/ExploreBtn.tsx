"use client"

import posthog from "posthog-js"

const ExploreBtn = () => {
  const handleExploreClick = () => {
    posthog.capture("event_catalog_explored")
  }

  return (
    <button type="button" id="explore-btn" className="mt-7 mx-auto" onClick={handleExploreClick}>
        <a href="#events">
            Explore Event
            <img src="/icons/arrow-down.svg" alt="arrow down " width="20" height="20"/>
        </a>
    </button>
  )
}

export default ExploreBtn