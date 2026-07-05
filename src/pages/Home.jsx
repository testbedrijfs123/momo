import React from "react";
import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import LeaseCategories from "@/components/home/LeaseCategories";
import FeaturedCars from "@/components/home/FeaturedCars";
import BrandStory from "@/components/home/BrandStory";
import HalalLease from "@/components/home/HalalLease";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <div>
      <Hero />
      <StatsBar />
      <LeaseCategories />
      <FeaturedCars />
      <BrandStory />
      <HalalLease />
      <Testimonials />
      <CTASection />
    </div>
  );
}