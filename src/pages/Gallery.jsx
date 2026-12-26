import SecondaryHeader from '../components/layout/SecondaryHeader';
import GallerySection from '../components/sections/GallerySection';
import ReviewSlider from '../components/sections/ReviewSlider';
import Achievement from "../components/sections/Achievement";
import { testimonals } from "../data/content";

const Gallery = () => {
  return (
    <>
      {/* Hero Section */}
      <SecondaryHeader heading={"Step Inside FitSync"} subheading={"World-class facilities, top-notch equipment, and an unbeatable atmosphere."} text={"Our gallery captures the energy, discipline, and passion of FitSync members. From intense workouts to inspiring achievements, take a look at what makes FitSync special."} button={["Take a Virtual Tour"]}/>
      {/* Achievements Section */}
      <Achievement />

      {/* Main Gallery */}
      <GallerySection heading={"FitSync in Action"} subheading={"Explore our gallery of inspiring fitness journeys, achievements, and community events."} btn={"View More"} />

      {/* Testimonials Section */}
      <ReviewSlider heading={"What Our Members Say"} subheading={"Read testimonials from fitness enthusiasts who found their strength with us."} data={testimonals} />
      
        {/* CTA Section */}
      <section className="py-12 px-8 text-center ">
      <h3 className='md:text-4xl text-3xl capitalize font-bold text-red-600'>Join FitSync Today!</h3>
      <p className='md:text-lg text-base text-gray-600'>Experience the best in fitness and training.</p>
        <button className="mt-4 px-6 py-3 button mx-auto">Get Started</button>
      </section>
      
    </>
  );
};

export default Gallery;
