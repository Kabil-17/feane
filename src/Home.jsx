import Navbar from "./Navbar"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button.jsx"
import Menu from './Menu'
import About from './About'
import BookTable from "./BookTable"
import { useState } from "react"
import Autoplay from "embla-carousel-autoplay"


function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className={`bg-[url('/images/hero-bg.jpg')] h-screen bg-cover bg-center bg-no-repeat
                      transition-transform duration-500 ease-in-out 
                      `}>
        <section className="text-white flex lg:mx-50 md:mx-10 mx-4 min-h-[calc(100vh-80px)]">
          <Carousel className="w-[62%] h-[90vh] mt-10 lg:mt-24 sm:w-full"
          


      plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}>
  
            <CarouselContent className="h-auto">
              <CarouselItem>
                <h1 className="text-6xl font-dancing mb-6">Fast Food Restaurent</h1>
                <p>Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia laborum quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat dolore, iste magni quos nihil ducimus libero ipsam.</p>
                <Button className="bg-amber-300 hover:bg-amber-600 text-md rounded-4xl h-11 w-45 mt-4">Order Now</Button>
              </CarouselItem>
              <CarouselItem>
                <h1 className="text-6xl font-dancing mb-6">Fast Food Restaurent</h1>
                <p>Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia laborum quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat dolore, iste magni quos nihil ducimus libero ipsam.</p>
                <Button className="bg-amber-300 hover:bg-amber-600 text-md rounded-4xl h-11 w-45 mt-4">Order Now</Button>
              </CarouselItem>
              <CarouselItem>
                <h1 className="text-6xl font-dancing mb-6">Fast Food Restaurent</h1>
                <p>Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia laborum quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat dolore, iste magni quos nihil ducimus libero ipsam.</p>
                <Button className="bg-amber-300 hover:bg-amber-600 text-md rounded-4xl h-11 w-45 mt-4">Order Now</Button>
              </CarouselItem>
            </CarouselContent>
            <div className="bottom-10">
              <CarouselPrevious className="p-5 text-black left-2" />
            <CarouselNext className="p-5 text-black right-2" />
            </div>
          </Carousel>
        </section>
      </div>

      <div className="py-10 flex justify-center gap-8">
        <div className="bg-gray-900 rounded-sm lg:h-54 md:h-93  lg:w-139 md:w-82 flex items-center lg:flex-row flex-col lg:justify-start lg:ps-4 justify-evenly">
          <div className="border-4 border-amber-300 rounded-full overflow-hidden">
            <img src="images/o1.jpg" className=" rounded-full h-42 transition-transform hover:scale-105 duration-300" />
          </div>
          <span className="text-white ms-3 flex flex-col gap-3 items-center">
            <p className="text-2xl font-dancing">Tasy Thursdays</p>
            <p className="text-5xl font-dancing">20%<sub className="text-sm">off</sub></p>
            <Button className="bg-amber-400 hover:bg-amber-600 text-md rounded-4xl h-11 w-45">Order Now <i className="nav-items bi bi-cart2 text-2xl"></i></Button>
          </span>
        </div>

        <div className="bg-gray-900 rounded-sm lg:h-54 md:h-93  lg:w-139 w-82 flex items-center lg:flex-row flex-col lg:justify-start lg:ps-4 justify-evenly">
          <div className="border-4 border-amber-300 rounded-full overflow-hidden">
            <img src="images/o2.jpg" className=" rounded-full h-42 transition-transform hover:scale-105 duration-300" />
          </div>
          <span className="text-white ms-3 flex flex-col gap-2 items-center">
            <p className="text-2xl font-dancing">Pizza Days</p>
            <p className="text-5xl font-dancing">15%<sub className="text-sm">off</sub></p>
            <Button className="bg-amber-400 hover:bg-amber-600 text-md rounded-4xl h-11 w-43">Order Now <i className="nav-items bi bi-cart2 text-2xl"></i></Button>
          </span>
        </div>
      </div>

      <Menu />
      <About />
      <BookTable />
    </>
  )
}

export default Home