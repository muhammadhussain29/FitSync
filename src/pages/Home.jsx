import React, { useContext, useRef } from 'react'
import MainHeader from '../components/MainHeader'
import About from '../components/About'
import Facilities from '../components/Facilities'
import GallerySection from '../components/GallerySection'
import ProductSection from '../components/ProductSection'
import Trainers from '../components/Trainers'
import FAQ from '../components/FAQ'
import { ProductsList } from '../context/productData'
import { faqsHome } from '../constant/data'

const Home = () => {

  const product = useContext(ProductsList)

  const learnMoreRef = useRef(null);

  const handleScroll = () => {
    learnMoreRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <MainHeader handleScroll={handleScroll} />
      <About ref={learnMoreRef} />
      {/* <Facilities /> */}
      <GallerySection heading={"Our Fitness Journey"} subheading={"Explore the moments that define FitSync"} btn={"Visit Gallery"} />
      <ProductSection heading={"Our Latest Products"} subheading={"Discover the best deals on high-quality products"} products={product.slice(0, 4)} button={"View All Products"} />
      <Trainers />
      <FAQ heading={"Got Questions? We've Got Answers!"} subheading={"Explore our FAQs to learn more about FitSync and how we can help you achieve your fitness goals"} faqs={faqsHome} />
    </>
  )
}

export default Home