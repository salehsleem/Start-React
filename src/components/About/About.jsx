import  { useEffect } from 'react';
import './about.css';
import $ from 'jquery'
export default function About() {
    
    useEffect(() => {
        $("nav ul a").removeClass("model");
        $("nav ul a").eq(1).addClass("model");
        console.log(window.location.pathname);
    }, []);

    return <>
        <section className='p-5 overflow-hidden' id='About'>
            <div className="container text-white p-5">
                <div className="aboutContent text-center ">
                    <h2 >About</h2>
                    <div className='start mb-4 m-auto'><i className='fa fa-star fa-2x'></i></div>
                </div>
                <div className="row w-90 m-auto g-5">
                    <div className="col-md-6 col-sm-12 pe-5">
                        <div className="contentParag fs-4">
                            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
                        </div>
                    </div>
                    <div className="col-md-6 col-sm-12 ">
                        <div className="contentParag fs-4">
                            You can create your own custom avatar for the masthead, change the icon in the dividers, and add your email address to the contact form to make it fully functional!
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
}
