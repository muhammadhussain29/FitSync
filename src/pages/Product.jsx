import React, { useContext } from 'react'
import SecondaryHeader from '../components/SecondaryHeader';
import ProductSection from '../components/ProductSection';
import FAQ from '../components/FAQ';
import ReviewSlider from '../components/ReviewSlider';
import { ProductsList } from '../context/productData';
import { faqsProduct, reviewsProduct } from '../constant/data';

const Product = () => {

  const product = useContext(ProductsList)

  const featured = product.filter((e) => {
    if (e.featured)
      return e;
  })

  const supplements = product.filter((e) => {
    if (e.type == "supplement")
      return e;
  })

  const accessory = product.filter((e) => {
    if (e.type == "accessory")
      return e;
  })

  return (
    <>
      <SecondaryHeader heading={"Gear Up. Power On."} subheading={"Explore Premium Gym Products for Every Fitness Level"} text={"At FitSync, we offer a curated selection of premium gym equipment, stylish apparel, and performance-boosting supplements. Whether you're a beginner or a seasoned athlete, our products are designed to help you train smarter, recover faster, and stay motivated on your fitness journey. Gear up and stay ahead!"} button={["View Best Sellers", "Explore Products"]} />
      {/* Featured Products */}
      <ProductSection heading={"Hot Picks of the Month!"} subheading={"Don't Miss Out on Our Must-Have Gym Essentials."} products={featured} button={false} />
      {/* Supplements */}
      <ProductSection heading={"Power Up with Essential Supplements"} subheading={"Boost Strength, Endurance, and Recovery with Our Expertly Crafted Formulas."} products={supplements} button={false} />
      {/* Accessories */}
      <ProductSection heading={" Accessorize Your Fitness Journey!"} subheading={"From Lifting Gloves to Resistance Bands – We've Got You Covered."} products={accessory} button={false} />
      <ReviewSlider heading={"User Reviews"} subheading={"See the difference FitSync can make for you."} data={reviewsProduct} />
      <FAQ heading={"Supplement & Accessory FAQs"} subheading={"Get Insights to Make Informed Choices for Your Fitness Journey."} faqs={faqsProduct} />

    </>
  )
}

export default Product