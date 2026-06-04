// import  { useEffect } from 'react';
import { useEffect } from 'react';
import './contact.css';
import $ from 'jquery';

export default function About() {
    useEffect(() => {

        $("nav ul a").removeClass("model");
        $("nav ul a").eq(2).addClass("model");

        $("#name").keyup(function () {
            if ($("#name").val() != "") {
                $(".userNameBox label").removeClass("d-none");
                $("label").css("color", "black");
                $(".userNameBox label").css("color", "rgb(26, 188, 156)");
                $(".userNameBox p").addClass("d-none");
            }
            else {
                $(".userNameBox label").addClass("d-none");
            }
        });

        $("#email").keyup(function () {
            if ($("#email").val() != "") {
                $(".emailBox label").removeClass("d-none");
                $("label").css("color", "black");
                $(".emailBox label").css("color", "rgb(26, 188, 156)");
                $(".emailBox p").addClass("d-none");
            }
            else {
                $(".emailBox label").addClass("d-none");
            }
        });

        $("#phone").keyup(function () {
            if ($("#phone").val() != "") {
                $(".phoneNumber label").removeClass("d-none");
                $("label").css("color", "black");
                $(".phoneNumber label").css("color", "rgb(26, 188, 156)");
                $(".phoneNumber p").addClass("d-none");
            }
            else {
                $(".phoneNumber label").addClass("d-none");
            }
        });

        $("#message").keyup(function () {
            if ($("#message").val() != "") {
                $(".message label").removeClass("d-none");
                $("label").css("color", "black");
                $(".message label").css("color", "rgb(26, 188, 156)");
                $(".message p").addClass("d-none");
            }
            else {
                $(".message label").addClass("d-none");
            }
        })

        $("#buttonForm").click(function () {
            if ($("#name").val() == "") {
                $(".userNameBox p").removeClass("d-none");
            }
            else {
                $(".userNameBox p").addClass("d-none");
            }
            if ($("#email").val() == "") {
                $(".emailBox p").removeClass("d-none")
            }
            else {
                $(".emailBox p").addClass("d-none");
            }
            if ($("#phone").val() == "") {
                $(".phoneNumber p").removeClass("d-none")
            }
            else {
                $(".phoneNumber p").addClass("d-none");
            }
            if ($("#message").val() == "") {
                $(".message p").removeClass("d-none")
            }
            else {
                $(".message p").addClass("d-none");
            }

            if ($("#name").val() == '' || $("#email").val() == '' || $("#phone").val() == '' || $("#message").val() == '') {
                $("#errorMessage p").html(`Sorry ${$("#name").val()}, it seems that my mail server is not responding. Please try again later!`);
                $("#errorMessage").removeClass("d-none");
            }
        });

        $("#closeMessage").click(function () {
            $("#errorMessage").addClass("d-none")
        });

        $("#name").click(function () {
            $(".userNameBox p").addClass("d-none");
            $("label").css("color", "black");
            $(".userNameBox label").css("color", "rgb(26, 188, 156)");
        });
        $("#email").click(function () {
            $(".emailBox p").addClass("d-none");
            $("label").css("color", "black");
            $(".emailBox label").css("color", "rgb(26, 188, 156)");
        });
        $("#phone").click(function () {
            $(".phoneNumber p").addClass("d-none");
            $("label").css("color", "black");
            $(".phoneNumber label").css("color", "rgb(26, 188, 156)");
        });
        $("#message").click(function () {
            $(".message p").addClass("d-none");
            $("label").css("color", "black");
            $(".message label").css("color", "rgb(26, 188, 156)");
        });

    }, []);

    return <>
        <section className='mt-5 py-5' id='Contact'>
            <div className="container m-auto">
                <div className="contentContact text-center w-75 m-auto">
                    <h2 className='w-100 mb-4'>CONTACT ME</h2>
                    <div className='startC mb-4 text-center m-auto'><i className='fa fa-star fa-2x'></i></div>
                    <form className='w-75 m-auto text-start'>
                        <div className="userNameBox ">
                            <label className='d-none' htmlFor='name'>Name</label>
                            <input id='name' className='py-3 w-100 ' type="text" placeholder='Name' />
                            <p className='text-danger mb-4 d-none'>. Please enter your name.</p>
                        </div>
                        <div className="emailBox ">
                            <label className=' d-none' htmlFor='email'>Email</label>
                            <input id='email' className='py-3 w-100 ' type="email" placeholder='Email' />
                            <p className='text-danger mb-4 d-none'>. Please enter your email.</p>
                        </div>
                        <div className="phoneNumber ">
                            <label className=' d-none' htmlFor='phone'>Phone Number</label>
                            <input id='phone' className='py-3 w-100 ' type="text" placeholder='Phone Number' />
                            <p className='text-danger mb-4 d-none'>. Please enter your phone.</p>
                        </div>
                        <div className="message ">
                            <label className=' d-none' htmlFor='message'>message</label>
                            <textarea id="message" className='w-100 py-3' rows={5} placeholder='Message'></textarea>
                            <p className='text-danger mb-4 d-none'>. Please Enter A Message.</p>
                        </div>

                        <div id='errorMessage' className=" d-none bg-danger text-black p-2 rounded-2 mb-2 position-relative">
                            <p className=''></p>
                            <i id='closeMessage' className='fa fa-close position-absolute top-50 end-0 mx-3'></i>
                        </div>

                        <button id='buttonForm' className='btn fs-3 border-0' type='button'>Send</button>
                    </form>
                </div>
            </div>
        </section>
    </>
}
