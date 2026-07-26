import HeroBanner from "@/component/Banner/HeroBanner";
import AmenitiesSection from "../component/AmenitiesSection/AmenitiesSection";
import Image from "next/image";
import HotelShowcase from "@/component/HotelShowcase/HotelShowcase";
import WhyChooseUs from "@/component/WhyChooseUs/WhyChooseUs";
import HotelsCarousel from "@/component/HotelsCarousel/HotelsCarousel";
import HotelTourFeature from "@/component/HotelTourFeature/HotelTourFeature";
import ClientFeedback from "@/component/ClientFeedback/ClientFeedback";
import HotelFeatureHero from "@/component/HotelFeatureHero/HotelFeatureHero";
import NewsFeedSliderSection from "@/component/NewfeedSection/NewsFeedSection";

export default async function Home() {


  return (
    <>
  <div className="flex justify-center items-center h-screen">
  <HeroBanner></HeroBanner>
</div>
<AmenitiesSection/>
<HotelShowcase/>
<WhyChooseUs/>
<HotelsCarousel/>
<HotelTourFeature/> 
<ClientFeedback/>
<HotelFeatureHero/>
<NewsFeedSliderSection/>
</>
  );
}
