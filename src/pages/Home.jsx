import { useContext, useRef } from 'react'
import MainHeader from '../components/layout/MainHeader'
import About from '../components/sections/About'
import GallerySection from '../components/sections/GallerySection'
import ProductSection from '../components/sections/ProductSection'
import Trainers from '../components/sections/Trainers'
import FAQ from '../components/sections/FAQ'
import { ProductsList } from '../context/ProductData'
import { faqsHome } from '../data/content'

const Home = ({ addToCart }) => {

  const product = useContext(ProductsList)

  const learnMoreRef = useRef(null);

  const handleScroll = () => {
    learnMoreRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <MainHeader handleScroll={handleScroll} />
      <About ref={learnMoreRef} />
      <GallerySection heading={"Our Fitness Journey"} subheading={"Explore the moments that define FitSync"} btn={"Visit Gallery"} />
      <ProductSection addToCart={addToCart} heading={"Our Latest Products"} subheading={"Discover the best deals on high-quality products"} products={product.slice(0, 4)} button={"View All Products"} />
      <Trainers />
      <FAQ heading={"Got Questions? We've Got Answers!"} subheading={"Explore our FAQs to learn more about FitSync and how we can help you achieve your fitness goals"} faqs={faqsHome} />
    </>
  )
}

export default Home
