import React, { createContext } from 'react'

export const ProductsList = createContext()

const ProductData = ({ children }) => {

const product = [
  { image: new URL('/products/product1.png', import.meta.url).href, name: "Whey Protein", price: 54.99, featured: true, type: "supplement" },
  { image: new URL('/products/product2.png', import.meta.url).href, name: "Pre Workout", price: 49.99, type: "supplement" },
  { image: new URL('/products/product3.png', import.meta.url).href, name: "Lifting Gloves", price: 44.99, type: "accessory" },
  { image: new URL('/products/product4.png', import.meta.url).href, name: "Smart Water Bottle", price: 39.99, featured: true, type: "accessory" },
  { image: new URL('/products/product5.png', import.meta.url).href, name: "Mass Gainer", price: 59.99, type: "supplement" },
  { image: new URL('/products/product6.png', import.meta.url).href, name: "Wrist Wraps", price: 19.99, type: "accessory" },
  { image: new URL('/products/product7.png', import.meta.url).href, name: "Weight Lifting Belt", price: 34.99, type: "accessory" },
  { image: new URL('/products/product8.png', import.meta.url).href, name: "Shaker", price: 24.99, type: "accessory" },
  { image: new URL('/products/product9.png', import.meta.url).href, name: "Shaker", price: 19.99, type: "accessory" },
  { image: new URL('/products/product10.png', import.meta.url).href, name: "Sweat Proof Towel", price: 24.99, type: "accessory" },
  { image: new URL('/products/product11.png', import.meta.url).href, name: "Wrist Wrap and Straps", price: 49.99, type: "accessory" },
  { image: new URL('/products/product12.png', import.meta.url).href, name: "Blender Bottle", price: 29.99, type: "accessory" },
  { image: new URL('/products/product13.png', import.meta.url).href, name: "Sweat Proof Towel", price: 19.99, type: "accessory" },
  { image: new URL('/products/product14.png', import.meta.url).href, name: "Jumping Rope", price: 9.99, type: "accessory" },
  { image: new URL('/products/product15.png', import.meta.url).href, name: "Massage Gun", price: 49.99, type: "accessory" },
  { image: new URL('/products/product16.png', import.meta.url).href, name: "Massage Gun", price: 59.99, featured: true, type: "accessory" },
  { image: new URL('/products/product17.png', import.meta.url).href, name: "Yoga Matt", price: 19.99, type: "accessory" },
  { image: new URL('/products/product18.png', import.meta.url).href, name: "Gym Bag", price: 19.99, type: "accessory" },
  { image: new URL('/products/product19.png', import.meta.url).href, name: "Fitness Band", price: 39.99, featured: true, type: "accessory" },
  { image: new URL('/products/product20.png', import.meta.url).href, name: "Fitness Band", price: 34.99, type: "accessory" },
  { image: new URL('/products/product21.png', import.meta.url).href, name: "Post Workout", price: 44.99, type: "supplement" },
  { image: new URL('/products/product22.png', import.meta.url).href, name: "Post Workout", price: 39.99, type: "supplement" },
  { image: new URL('/products/product23.png', import.meta.url).href, name: "Protein Powder", price: 34.99, type: "supplement" },
  { image: new URL('/products/product24.png', import.meta.url).href, name: "Water Bottle", price: 14.99, type: "accessory" },
];


  return (
    <ProductsList.Provider value={product}>
        <div>{children}</div>
    </ProductsList.Provider>
  )
}

export default ProductData