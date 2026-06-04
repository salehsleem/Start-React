import React, { useEffect } from 'react';
import './portfolio.css';
import cabin from './cabin.png';
import cake from './cake.png';
import circus from './circus.png';
import game from './game.png';
import safe from './safe.png';
import submarine from './submarine.png';
import $ from 'jquery'

export default function Portfolio() {
    useEffect(() => {
        $("nav ul a").removeClass("model");
        $("nav ul a").eq(0).addClass("model");

        $(".layer").click(function () {
            let srcPhoto = $(this).parent().children('img').attr('src');
            let alter = $(this).parent().children('img').attr('alt');
            // console.log(srcPhoto);
            // console.log(alter);
            $("#titleImg").html(alter);
            $("#myImg").attr("src", srcPhoto);
            $("#myLayer").removeClass("d-none");
            $("body").css("overflow", "hidden");
        });

        $(".closeIcon").click(() => {
            $("#myLayer").addClass("d-none");
            $("body").css("overflow", "unset");

        })
        $(".btn").click(() => {
            $("#myLayer").addClass("d-none");
            $("body").css("overflow", "unset");
        })

    }, []);

    return <>
        <section className='position-relative pt-5 mt-5 pb-5 mb-5' id='Portfolio'>
            <div className="portfolioContent mb-5 pb-5">
                <div className="headPortfolio text-center">
                    <h2 className='w-100'>PORTFOLIO</h2>
                    <div className='startP mb-4 text-center m-auto'><i className='fa fa-star fa-2x'></i></div>
                </div>
                <div className="container py-5">
                    <div className="row gx-4 gy-4 mb-5 pb-5">
                        <div className="col-lg-4 col-md-6 col-sm-12">
                            <div className="contentImgPort position-relative">
                                <figure>
                                    <img className='w-100' src={cabin} alt="CABIN" />
                                    <figcaption className='layer position-absolute top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center'>
                                        <i className='fa fa-plus fa-5x fw-bold text-white'></i>
                                    </figcaption>
                                </figure>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12">
                            <div className="contentImgPort position-relative">
                                <figure>
                                    <img className='w-100' src={cake} alt="CAKE" />
                                    <figcaption className='layer position-absolute top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center'>
                                        <i className='fa fa-plus fa-5x fw-bold text-white'></i>
                                    </figcaption>
                                </figure>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12">
                            <div className="contentImgPort position-relative">
                                <figure>
                                    <img className='w-100' src={circus} alt="CIRCUS" />
                                    <figcaption className='layer position-absolute top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center'>
                                        <i className='fa fa-plus fa-5x fw-bold text-white'></i>
                                    </figcaption>
                                </figure>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12">
                            <div className="contentImgPort position-relative">
                                <figure>
                                    <img className='w-100' src={game} alt="GAME" />
                                    <figcaption className='layer position-absolute top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center'>
                                        <i className='fa fa-plus fa-5x fw-bold text-white'></i>
                                    </figcaption>
                                </figure>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12">
                            <div className="contentImgPort position-relative">
                                <figure>
                                    <img className='w-100' src={safe} alt="SAFE" />
                                    <figcaption className='layer position-absolute top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center'>
                                        <i className='fa fa-plus fa-5x fw-bold text-white'></i>
                                    </figcaption>
                                </figure>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12">
                            <div className="contentImgPort position-relative">
                                <figure>
                                    <img className='w-100' src={submarine} alt="SUBMARINE" />
                                    <figcaption className='layer position-absolute top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center'>
                                        <i className='fa fa-plus fa-5x fw-bold text-white'></i>
                                    </figcaption>
                                </figure>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div id='myLayer' className="position-fixed top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center bg-black bg-opacity-25 mb-2 d-none  w-100 mt-5 ">
            <div className="container bg-white bg-white  rounded-3 text-center  shadow-lg p-5 mt-5 py-5">
                <div className="infoImage m-auto position-relative">
                    <i className='closeIcon fa fa-close fa-3x position-absolute top-0 end-0 '></i>
                    <h2 id='titleImg' className='w-100'></h2>
                    <div className='startP mb-3 text-center m-auto'><i className='fa fa-star fa-2x'></i></div>
                    <img id='myImg' className='w-25 rounded-3' src="" alt="" />
                    <p className='w-75 m-auto my-3'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia neque assumenda ipsam nihil, molestias magnam, recusandae quos quis inventore quisquam velit asperiores, vitae? Reprehenderit soluta, eos quod consequuntur itaque. Nam.</p>
                    <button className='btn'><i className='fa fa-close'></i> Close Window</button>
                </div>
            </div>
        </div>
    </>
}
