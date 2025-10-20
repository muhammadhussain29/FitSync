import React from 'react'
import SecondaryHeader from '../components/SecondaryHeader';
import Newsletter from '../components/Newsletter';
import BlogsSection from '../components/BlogsSection';
import { blogs } from '../constant/data';

const Blog = () => {
  return (
    <div className="roboto">
      {/* Hero Section */}
      <SecondaryHeader heading={"Stay Informed, Stay Fit!"} subheading={"Your Ultimate Guide to Fitness, Nutrition & Wellness"} text={"Explore expert tips, workout guides, and nutrition hacks to take your fitness journey to the next level. Whether you're a beginner or a pro, we've got something for everyone!"} button={["Read Our Blogs","Subscribe for Updates"]}/>
      {/* Recent Blogs */}
      <BlogsSection heading={"Gym Talk: What’s New?"} subheading={"Discover fresh fitness content, from muscle-building tips to recovery strategies!"} blogs={blogs.slice(0,3)} />
      {/* previous blogs */}
      <BlogsSection heading={"Previously on FitSync Blog…"} subheading={"Rewind and read our best fitness articles you might have missed!"} blogs={blogs.slice(3)} />
      {/* Newsletter Signup */}
      <Newsletter/>
    </div>
  );
}

export default Blog