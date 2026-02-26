import React from 'react'
import { Button } from './components/ui/button'
import Navbar from './Navbar'

function About() {
  return (
    <><div className="bg-[url('/images/hero-bg.jpg')]">
      <div className="bg-[#222831] flex items-center gap-10 py-20 px-10 lg:px-60">
        <img src="/images/about-img.png" className="h-110 lg:h-155" />
        <div className="">
          <h1 className="font-dancing text-white text-4xl mb-5 font-bold">We Are Feane</h1>
          <p className="text-white text-[17px]">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All</p>
          <Button className="bg-amber-400 hover:bg-amber-600 rounded-4xl h-11 w-45 mt-6">Read More</Button>
        </div>
      </div>
      </div>
    </>
  )
}

export default About