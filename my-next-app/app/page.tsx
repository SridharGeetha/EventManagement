import ExploreBtn from '@/component/ExploreBtn'
import EventCard from '@/component/EventCard'
import { events } from '@/lib/constants'


const Home = () => {
  return (
    <main id="home">
      <h1 className="text-center">The Hub for Every Event <br /> Event Can&apos;t Miss You</h1>
      <p className="subheading">Hackathons, Meetups, and More</p>

      <ExploreBtn />

      <section id="events" className="events mt-12">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </section>
    </main>
  );
};

export default Home