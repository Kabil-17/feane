import React from 'react'

function Footer() {
    return (
        <div className="footer bg-[#222831]">
            <div className="grid grid-cols-3 items-center justify-evenly p-10">
                <div className="foot">
                    <h1 className="font-dancing text-3xl">Contact Us</h1>
                    <h2><i className="bi bi-geo-alt-fill"></i> Location</h2>
                    <h2><i className="bi bi-telephone-fill"></i> Call +01 1234567789</h2>
                    <h2><i className="bi bi-envelope"></i> demo@gmail.com</h2>
                </div>
                <div className="foot">
                    <h1 className="font-dancing text-3xl">Fean</h1>
                    <p>Necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with</p>
                </div>
                <div className="foot">
                    <h1 className="font-dancing text-3xl">Opening Hours</h1>
                    <p>Everyday</p>
                    <p>10.00 AM-10.00 PM</p>
                </div>
            </div>
            <div className="flex justify-center gap-2">
                <i className="bi bi-facebook ic"></i>
                <i className="bi bi-twitter ic"></i>
                <i className="bi bi-linkedin ic"></i>
                <i className="bi bi-instagram ic"></i>
                <i className="bi bi-threads ic"></i>
            </div>

            <div className="flex flex-col items-center pt-8 pb-8 gap-8">
                <p>© 2026 All Rights Reserved By Free Html Templates</p>
                <p>© Distributed By ThemeWagon</p>
            </div>
        </div>
    )
}

export default Footer