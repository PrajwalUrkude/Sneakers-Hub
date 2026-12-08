import righto from "../img/righto.png";
import ad1 from "../img/ad1.png";
import ad2 from "../img/ad2.png";
import ad3 from "../img/ad3.png";
import ad4 from "../img/ad4.png";
import diamond from "../img/diamond.png";
import face from "../img/face.png";
import instagram from "../img/instagram.png";
import twit from "../img/twit.png";
import yout from "../img/yout.png";
import tru from "../img/tru.png";
import shiel from "../img/shiel.png";
import cust from "../img/cust.png";
import bard from "../img/bard.png";
import nik from "../img/nik.png";
import adid from "../img/adid.png";
import puma from "../img/puma.png";
import skech from "../img/skech.png";
import reebok from "../img/reebok.jpeg";
import fila from "../img/fila.jpeg";
import news from "../img/news.jpeg";
import converse from "../img/converse.png";

const Services = () => {
  return (
    <>
      <div className="h-auto rounded-b-2xl rounded-t-2xl m-4">
        <h1 className="font-bold text-sm text-center text-orange-500 pt-2">
          ──── OUR COLLECTION ────
        </h1>
        <h2 className="font-bold text-3xl text-center">
          Find Your Perfect Style
        </h2>
        <p className="font-semibold text-sm text-center w-140 pt-2 mx-auto text-gray-500">
          Different Vibes, Same Comfort, Explore Our Top Categories
        </p>
        <div className="flex justify-evenly w-290 mx-auto mt-4 ">
          <div className=" flex flex-col items-center justify-center bg-gray-200 h-65 w-60 rounded-xl mx-2 my-2 border-2 border-gray-300">
            <img className="h407 w-40" src={ad1} alt="" />
            <h1 className="font-bold text-center">Running</h1>
            <p className="text-gray-600 text-sm text-center">
             Step Into Style And Comfort
            </p>
            <div className="flex items-center justify-center text-center text-orange-500 mx-4 font-bold pb-2">
              <button className="pr-2">Explore</button>
              <img className="w-6 h-6 mt-1" src={righto} alt="" />
            </div>
          </div>

          <div className=" flex flex-col items-center justify-center bg-gray-200 h-65 w-60 rounded-xl mx-2 my-2 border-2 border-gray-300">
            <img className="h-40 w-40" src={ad2} alt="" />
            <h1 className="font-bold text-center ">Casual</h1>
            <p className="text-gray-600 text-sm text-center">
             Walk With Confidence Every Day
            </p>
            <div className="flex items-center justify-center text-center text-orange-500 mx-4 font-bold pb-2">
              <button className="pr-2">Explore</button>
              <img className="w-6 h-6 mt-1" src={righto} alt="" />
            </div>
          </div>

          <div className=" flex flex-col items-center justify-center bg-gray-200 h-65 w-60 rounded-xl mx-2 my-2 border-2 border-gray-300">
            <img className="h-40 w-40" src={ad3} alt="" />
            <h1 className="font-bold text-center">Streetwear</h1>
            <p className="text-gray-600 text-sm text-center">
              Perfect Shoes For Every Occasion
            </p>
            <div className="flex items-center justify-center text-center text-orange-500 mx-4 font-bold pb-2">
              <button className="pr-2">Explore</button>
              <img className="w-6 h-6 mt-1" src={righto} alt="" />
            </div>
          </div>

          <div className=" flex flex-col items-center justify-center bg-gray-200 h-65 w-60 rounded-xl mx-2 my-2 border-2 border-gray-300 ">
            <img className="h-40 w-40" src={ad4} alt="" />
            <h1 className="font-bold text-center">Sports</h1>
            <p className="text-gray-600 text-sm text-center">
             Upgrade Your Look With Us
            </p>
            <div className="flex items-center justify-center text-center text-orange-500 mx-4 font-bold pb-2">
              <button className="pr-2">Explore</button>
              <img className="w-6 h-6 mt-1" src={righto} alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-auto gap-5 pt-4 px-4 py-4 m-4 rounded-xl bg-gray-200">
        <div className="w-120 pl-8 ">
          <p className="font-bold text-sm text-orange-500 pt-3">
            * OUR SERVICES
          </p>
          <h1 className="font-bold text-3xl">What We Offer</h1>
          <p className="text-gray-500 font-semibold w-100 pt-3">
           We offer a stylish and comfortable shoes for every occasion.
            From sneakers to everyday footwear, find the perfect pair that matches your style. 
          </p>
        </div>
        <div className="flex justify-evenly w-290 mx-auto mt ">
          <div className="bg-gray-100 flex flex-col items-center justify-center h-35 w-40 rounded-xl mx-2 my-2 border-2 border-gray-300">
            <div className="bg-orange-200 mb-2 rounded-full p-2">
              <img className="h-4 w-4 " src={tru} alt="" />
            </div>
            <h1 className="font-semibold text-sm px-2 text-center">
              Fast & Reliable Delivery
            </h1>
            <p className="text-gray-600 text-sm text-center font-semibold w-30">
             Delivered With the Extra Care
            </p>
          </div>

          <div className=" bg-gray-100 flex flex-col items-center justify-center h-35 w-40 rounded-xl mx-2 my-2 border-2 border-gray-300">
            <div className="bg-orange-200 mb-2 rounded-full p-2">
              <img className="h-4 w-4 " src={shiel} alt="" />
            </div>
            <h1 className="font-semibold text-sm px-2 text-center">
              Easy Returns & Exchange
            </h1>
            <p className="text-gray-600 text-sm text-center font-semibold w-30">
             Shop Without Any Worries
            </p>
          </div>

          <div className="bg-gray-100 flex flex-col items-center justify-center h-35 w-40 rounded-xl mx-2 my-2 border-2 border-gray-300">
            <div className="bg-orange-200 mb-2 rounded-full p-2">
              <img className="h-4 w-4 " src={cust} alt="" />
            </div>
            <h1 className="font-semibold text-sm px-2 text-center">
              24/7 Customer Support
            </h1>
            <p className="text-gray-600 text-sm text-center font-semibold w-40">
              We're Always By Your Side
            </p>
          </div>

          <div className="bg-gray-100 flex flex-col items-center justify-center h-35 w-40 rounded-xl mx-2 my-2 border-2 border-gray-300 ">
            <div className="bg-orange-200 mb-2 rounded-full p-2">
              <img className="h-4 w-4 " src={bard} alt="" />
            </div>
            <h1 className="font-semibold text-sm px-2 text-center pt-2 ">
              100% Original Products
            </h1>
            <p className="text-gray-600 text-sm text-center font-semibold w-40">
             Quality You Can always Trust
            </p>
          </div>
        </div>
      </div>

      <div className="h-70 bg-gray-200 rounded-b-2xl rounded-t-2xl m-4">
        <div className="flex items-center justify-between mx-10">
          <div className="p-4">
            <h1 className="font-bold text-sm  text-orange-500 pt-2">
              * TOP BRANDS
            </h1>
            <h2 className="font-bold text-3xl">Shop Your Favourite Brands</h2>
            <p className="font-semibold text-sm w-100 pt-2 text-gray-500">
             Explore your favourite footwear brands and latest styles. 
             Find perfect shoes that match your personality, comfort, & lifestyle.
            </p>
          </div>
          <div>
            <div className="flex items-center justify-center text-center text-orange-500 mx-4 font-bold pb-2">
              <button className="pr-2">View All Brands</button>
              <img className="w-6 h-6 mt-1" src={righto} alt="" />
            </div>
          </div>
        </div>

        <div className="flex gap-5 items-center justify-center pt-2">
          <img className="h-25 w-35 bg-white rounded-xl p-4" src={nik} alt="" />
          <img
            className="h-25 w-35 bg-white rounded-xl p-4"
            src={adid}
            alt=""
          />
          <img
            className="h-25 w-35 bg-white rounded-xl p-4"
            src={puma}
            alt=""
          />
          <img
            className="h-25 w-35 bg-white rounded-xl p-4"
            src={skech}
            alt=""
          />
          <img
            className="h-25 w-35 bg-white rounded-xl p-4"
            src={reebok}
            alt=""
          />
          <img
            className="h-25 w-35 bg-white rounded-xl p-4"
            src={fila}
            alt=""
          />
          <img
            className="h-25 w-35 bg-white rounded-xl p-4"
            src={news}
            alt=""
          />
          <img
            className="h-25 w-35 bg-white rounded-xl p-4"
            src={converse}
            alt=""
          />
        </div>
      </div>

      <div className=" flex items-center justify-around w-auto px-4 py-2 my-2 mx-4 bg-gray-400 rounded-xl">
        <div>
          <div className="flex items-center text-white">
            <img
              className=" bg-orange-100 p-1 rounded-full"
              src={diamond}
              alt=""
            />
            <h1 className="font-bold pl-2 text-xl">
              Brands <span className="text-orange-500"> Villa</span>
            </h1>
          </div>
          <p className="font-semibold text-sm pl-1 text-white">
            Better Shoes, Brighter Days
          </p>
        </div>
        <div className="flex gap-5 font-semibold text-sm text-white">
          <ul>Home</ul>
          <ul>About</ul>
          <ul>Services</ul>
          <ul>Contact</ul>
        </div>
        <div className="flex gap-3 ">
          <img src={face} alt="" />
          <img src={instagram} alt="" />
          <img src={twit} alt="" />
          <img src={yout} alt="" />
        </div>
        <p className="font-semibold text-sm text-white">
          2026 BrandsVilla. All rights reserved.{" "}
        </p>
      </div>
    </>
  );
};

export default Services;
