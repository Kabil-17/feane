import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from "@/components/ui/button"
import { useLocation } from 'react-router-dom'


function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const location = useLocation();

    useEffect(()=>{
        setIsOpen(false)
    },[location])
    return (
        // relative so dropdown can position itself below
        <>
            <div className="bg-[url('/images/hero-bg.jpg')] bg-cover">
                <nav className="flex justify-between items-center  text-white lg:mx-50 md:mx-10 mx-4 h-16">

                    <Link to="/" className="text-3xl font-dancing">Feane</Link>

                <div className="hidden lg:flex gap-8  text-lg">
                    <Link to="/" onClick={()=>setIsOpen(false)} className="nav-items">Home</Link>
                    <Link to="/menu" className="nav-items">Menu</Link>
                    <Link to="/about" className="nav-items">About</Link>
                    <Link to="/booktable" className="nav-items">BOOK TABLE</Link>
                </div>

                <div className="hidden lg:flex gap-4 items-center text-xl">
                    <i className="nav-items bi bi-person-fill"></i>
                    <i className="nav-items bi bi-cart2"></i>
                    <i className="nav-items bi bi-search"></i>
                    <Button className="bg-amber-400 hover:bg-amber-500 rounded-4xl h-11 w-35">
                        Order Online
                    </Button>
                </div>

                {/* Hamburger - only shows below lg */}
                <div className="lg:hidden text-white cursor-pointer"
                    onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ?
                        <i className="bi bi-x-lg text-4xl transition-all duration-300 ease-in-out"></i>
                        : <i className="bi bi-list text-4xl transition-all duration-300 ease-in-out"></i>
                    }
                </div>
            </nav>
            <div className={`
                lg:hidden
                overflow-hidden
                transition-all duration-300 ease-in-out
                ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}
                mx-4 md:mx-7 mt-4 text-white`}>
                <div className="flex flex-col gap-4 items-center">
                    <Link to="/" className="nav-items">Home</Link>
                    <Link to="/menu" className="nav-items">Menu</Link>
                    <Link to="/about" className="nav-items">About</Link>
                    <Link to="/booktable" className="nav-items">BOOK TABLE</Link>
                </div>
                <div className="flex justify-center items-center gap-5 mt-5 text-xl">
                    <i className="nav-items bi bi-person-fill"></i>
                    <i className="nav-items bi bi-cart2"></i>
                    <i className="nav-items bi bi-search"></i>
                    <Button className="bg-amber-400 hover:bg-amber-500 rounded-4xl h-11 w-35">
                        Order Online
                    </Button>
                </div>
            </div>
            </div>
        </>
    )
}

export default Navbar


/*
  import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from "@/components/ui/button"

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    // Single source of truth for all nav content
    const navLinks = [
        { to: "/", label: "Home" },
        { to: "/menu", label: "Menu" },
        { to: "/about", label: "About" },
        { to: "/booktable", label: "BOOK TABLE" }
    ]

    const icons = [
        "bi bi-person-fill",
        "bi bi-cart2",
        "bi bi-search"
    ]

    // Reusable component for rendering links
    const NavLinks = ({ className, onClick }) => (
        <div className={className}>
            {navLinks.map((link) => (
                <Link 
                    key={link.to} 
                    to={link.to} 
                    className="nav-items"
                    onClick={onClick}
                >
                    {link.label}
                </Link>
            ))}
        </div>
    )

    // Reusable component for rendering icons
    const NavIcons = ({ className }) => (
        <div className={className}>
            {icons.map((icon, index) => (
                <i key={index} className={`nav-items ${icon}`}></i>
            ))}
        </div>
    )

    // Reusable button component
    const OrderButton = ({ className }) => (
        <Button className={`bg-amber-400 hover:bg-amber-500 rounded-4xl h-11 w-35 ${className}`}>
            Order Online
        </Button>
    )

    return (
        <div className="relative">
            <nav className='flex justify-between text-white pt-8 lg:mx-50 md:mx-7 mx-4 items-center'>
                
                // Logo 
                <div className="text-xl font-bold">Feane</div>

                // Desktop - horizontal layout 
                <NavLinks className="hidden lg:flex gap-9" />

                <div className="hidden lg:flex gap-3 items-center">
                    <NavIcons className="flex gap-3" />
                    <OrderButton />
                </div>

                // Hamburger 
                <div className="lg:hidden text-white cursor-pointer"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen
                        ? <i className="bi bi-x-lg text-4xl transition-all duration-300"></i>
                        : <i className="bi bi-list text-5xl transition-all duration-300"></i>
                    }
                </div>
            </nav>

            // Mobile Dropdown - vertical layout, same content!
            <div className={`
                lg:hidden 
                overflow-hidden 
                transition-all duration-300 ease-in-out
                ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
                bg-black/90 mx-4 md:mx-7 rounded-xl mt-2
            `}>
                <NavLinks 
                    className="flex flex-col items-center gap-5 pt-6" 
                    onClick={() => setIsOpen(false)}
                />
                
                <NavIcons className="flex justify-center gap-6 text-xl mt-5" />
                
                <OrderButton className="mx-auto block mt-5 mb-6" />
            </div>
        </div>
    )
}

export default Navbar 
*/ 