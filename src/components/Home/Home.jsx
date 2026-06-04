import React, { useEffect } from 'react';
import svg from './avataaars.svg'
import './home.css';
import $ from 'jquery'
export default function Home() {
    useEffect(() => {
        $("nav ul a").removeClass("model")
    }, [])
    return <>
        <div id='Home' className="homeContent vh-100  pt-5 d-flex  flex-wrap justify-content-center align-items-center align-content-center   text-white">
            <img src={svg} className='homeImg mb-3 mt-5 pt-5 ' alt="homeImg" />
            <h1 className='w-100 text-center'>START REACT</h1>
            <div className='start mb-4 '><i className='fa fa-star fa-2x'></i></div>
            <p className='fs-3 w-100 text-center'>Graphic Artist - Web Designer - Illustrator</p>
        </div>
    </>
}
