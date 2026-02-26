import React from 'react'
import { Button } from './components/ui/button'
import Navbar from './Navbar'

function BookTable() {
  return (
    <>
      <div className="flex justify-center items-center lg:mx-50 mx-5 gap-5 my-20">
        <div className="flex flex-col gap-5 w-full">
          <h1 className="text-4xl font-dancing ">Book A Table</h1>
          <input type="text" placeholder="Your Name" className="h-12 ps-8 border-1 border-gray-600 rounded-sm" />
          <input type="number" placeholder="Phone Number" className="h-12 ps-8 border-1 border-gray-600 rounded-sm" />
          <input type="text" placeholder="Your Email" className="h-12 ps-8 border-1 border-gray-600 rounded-sm" />
          <input type="date" placeholder="Your Name" className="h-12 ps-8 border-1 border-gray-600 rounded-sm" />
          <Button className="h-11 w-45 bg-amber-400 hover:bg-amber-600 mt-10 rounded-2xl">Book Now</Button>
        </div>
        <div className="flex justify-center w-full">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117592.85892373115!2d79.13144940000001!3d10.752819900000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baab89cea453039%3A0xe113da9b1f632be6!2sThanjavur%2C%20Tamil%20Nadu!5e1!3m2!1sen!2sin!4v1772089771802!5m2!1sen!2sin" className="h-100 w-full border-0" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </>
  )
}

export default BookTable