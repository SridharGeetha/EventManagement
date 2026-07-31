"use client"

const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="mt-7 mx-auto" onClick={()=>{"Button Clicked"}}>
        <a href="#events">
            Explore Event
            <img src="/icons/arrow-down.svg" alt="arrow down " width="20" height="20"/>
        </a>
    </button>
  )
}

export default ExploreBtn