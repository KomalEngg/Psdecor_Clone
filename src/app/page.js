
import React,{Fragment} from 'react'
import Navbar from '@/components/Navbar'
import HeroCarousel from '@/components/HeroCarousel'
import PortfolioSection from '@/components/PortfolioSection'
import AboutSection from '@/components/AboutSection'
import VideoHero from '@/components/VideoHero'
import Excellence from '@/components/Excellence'
import ServicesGallery from '@/components/ServicesGallery'
import LoveNotes from '@/components/LoveNotes'
import BlogSection from '@/components/BlogSection'
import AwardsPage from '@/components/AwardsPage'
import WeddingLanding from '@/components/WeddingLanding'
import ContactPage from '@/components/ContactPage'
import Footer from '@/components/Footer'
import ServicesSection from './services/page'
const page = () => {
  return (
   <Fragment>

    <HeroCarousel/>
    <PortfolioSection/>
    <AboutSection/>
    <VideoHero/>
    <Excellence/>
    <ServicesSection/>
    <LoveNotes/>
    <BlogSection/>
    <AwardsPage/>
    <WeddingLanding/>
    <ContactPage/>
  
   </Fragment>
  )
}

export default page