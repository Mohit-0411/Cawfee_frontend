import React from 'react'
import HeroBanner from '../layout/HeroBanner'
import BestSellerCard from '../product/BestSellerCard'
import TopRatedCard from '../product/TopRatedCard'

const HomePage = () => {
  return (
    <div>
        <HeroBanner/>
        <BestSellerCard/>
        <TopRatedCard/>
    </div>
  )
}

export default HomePage