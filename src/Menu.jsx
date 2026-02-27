import { useState,useEffect } from 'react';
import { menu } from './data/menu'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function Menu() {

  const buttons = ["All", "Burger", "Pizza", "Pasta", "Fries"];
  const [active, setActive] = useState(null);
  const [cards,setCards] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(()=>{
    fetch("http://localhost:3001/menu")
    .then(data => data.json())
    .then(data=> {
      setCards(data)
      console.log(cards);
      
  })
    .catch(err => console.log(err))
  },[])

  let filteredData = 
            activeCategory === "All"
            ? menu
            : menu.filter( item => item.category === activeCategory)            

  return (
    <>
      <section>
        <div className="flex justify-center font-dancing">
          <p className="text-4xl mt-20 font-bold">Our Menu</p>
        </div>
        <div>
          <div className="flex justify-center items-center my-16  gap-5 text-black">
            {buttons.map((btn, index) => (
              <p
                key={index}
                data={btn}
                onClick={() => {
                  setActive(index)
                  setActiveCategory(btn)
                }}
                className={
                  active === index
                    ? "bg-blue-950 text-white text-lg flex items-center rounded-2xl px-4 py-1 "
                    : "bg-white"
                }
              >{btn}</p>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:mx-8 lg:mx-50 md:gap-5 items-center justify-center transition-all duration-1000">

          {filteredData.map((card)=>(
            <Card key={card.id} className=" h-110 my-3 border-none text-white bg-[#222831] ">
              <div className="flex justify-center items-center bg-[#F1F2F3]  bg-center h-[50%] rounded-bl-4xl rounded-t-xl">
                <img src={card.image} 
              className="h-40 w-40 hover:scale-110 transform-transition duration-300" />
              </div>
            <CardHeader>
              <CardTitle>{card.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{card.des}</p>
            </CardContent>
            <div className="flex justify-between mx-5 mb-2">
              <p>{card.price}</p>
              <i className="nav-items bi bi-cart2 bg-amber-400 p-2 rounded-full"></i>
            </div>
          </Card>
          ))}
        </div>
      </section>
    </>
  )
}

export default Menu