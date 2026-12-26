import { useContext } from 'react'
import SecondaryHeader from '../components/layout/SecondaryHeader';
import ProductSection from '../components/sections/ProductSection';
import FAQ from '../components/sections/FAQ';
import ReviewSlider from '../components/sections/ReviewSlider';
import { ProductsList } from '../context/ProductData';
import { faqsProduct, reviewsProduct } from '../data/content';

const Product = ({ addToCart }) => {

  const product = useContext(ProductsList)

  const featured = product.filter((e) => e.featured)

  const supplements = product.filter((e) => e.type === "supplement")

  const accessory = product.filter((e) => e.type === "accessory")

  return (
    <>
      <SecondaryHeader heading={"Gear Up. Power On."} subheading={"Explore Premium Gym Products for Every Fitness Level"} text={"At FitSync, we offer a curated selection of premium gym equipment, stylish apparel, and performance-boosting supplements. Whether you're a beginner or a seasoned athlete, our products are designed to help you train smarter, recover faster, and stay motivated on your fitness journey. Gear up and stay ahead!"} button={["View Best Sellers", "Explore Products"]} />
      {/* Featured Products */}
      <ProductSection addToCart={addToCart} heading={"Hot Picks of the Month!"} subheading={"Don't Miss Out on Our Must-Have Gym Essentials."} products={featured} button={false} />
      {/* Supplements */}
      <ProductSection addToCart={addToCart} heading={"Power Up with Essential Supplements"} subheading={"Boost Strength, Endurance, and Recovery with Our Expertly Crafted Formulas."} products={supplements} button={false} />
      {/* Accessories */}
      <ProductSection addToCart={addToCart} heading={" Accessorize Your Fitness Journey!"} subheading={"From Lifting Gloves to Resistance Bands – We've Got You Covered."} products={accessory} button={false} />
      <ReviewSlider heading={"User Reviews"} subheading={"See the difference FitSync can make for you."} data={reviewsProduct} />
      <FAQ heading={"Supplement & Accessory FAQs"} subheading={"Get Insights to Make Informed Choices for Your Fitness Journey."} faqs={faqsProduct} />

    </>
  )
}

export default Product
