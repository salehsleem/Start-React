
// import React from 'react';
import './footer.css'

export default function Footer() {
    return <>
        <section id='Footer'>
            <div className="container text-white py-5">
                <div className="row  m-auto py-5 text-center">
                    <div className="col-lg-4 col-md-6 col-sm-12 mb-5 px-5">
                        <div className="content">
                            <h2 className='mb-4'>LOCATION</h2>
                            <p className='fs-5'>2215 John Daniel Drive Clark, MO 65243</p>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 mb-5">
                        <div className="content m-auto text-center">
                            <h2 className='mb-4'>AROUND THE WEB</h2>
                            <ul className='list text-center m-auto text-decoration-none list-unstyled d-flex justify-content-center align-items-center'>
                                <li><a className='text-decoration-none text-white mx-2' href="#"><i className='fa-brands fa-facebook-f'></i></a></li>
                                <li><a className='text-decoration-none text-white mx-2' href="#"><i className='fa-brands fa-twitter'></i></a></li>
                                <li><a className='text-decoration-none text-white mx-2' href="#"><i className='fa-brands fa-linkedin-in'></i></a></li>
                                <li><a className='text-decoration-none text-white mx-2' href="#"><i className='fa fa-globe'></i></a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 mb-5">
                        <div className="content">
                            <h2 className='mb-4'>ABOUT FREELANCER</h2>
                            <p className='fs-5'>Freelance is a free to use, MIT licensed Bootstrap theme created by Route</p>
                        </div>
                    </div>
                </div>

            </div>
            <div className="endFooter w-100 p-5 text-white text-center">
                Copyright © Your Website 2021
            </div>
        </section>
    </>
}
