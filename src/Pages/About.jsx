import right from "../img/right.png";
import right1 from "../img/right1.png";
import about1 from "../img/about1.png";
import legs from "../img/legs.jpeg";
import cloud from "../img/cloud.png";
import shield from "../img/shield.png";
import star from "../img/star.png";
import heart from "../img/heart.png";
import comfort from "../img/comfort.jpeg";
import delivery from "../img/delivery.jpeg";
import material from "../img/material.jpeg";
import modern from "../img/modern.jpeg";
import bulb from "../img/bulb.png";
import diamond from "../img/diamond.png";
import face from "../img/face.png";
import instagram from "../img/instagram.png";
import twit from "../img/twit.png";
import yout from "../img/yout.png";

const About = () => {
  return (
    <>
      <div className="flex w-auto gap-15 pt-4 px-4 py-4 m-4 bg-gray-200 rounded-xl">
        <div className="w-1/2 pl-8 ">
          <p className="font-bold text-lg text-orange-500">ABOUT US ──</p>
          <h1 className="font-bold text-6xl">
            Step Into <br />
            <span className="text-orange-500">Your Story</span>
          </h1>
          <p className="text-gray-500 font-semibold w-100 pt-3">
            Make every step special with shoes that reflect your style and
            personality. Walk with confidence, explore new journeys, and create
            unforgettable memories.
          </p>
          <div className="flex bg-orange-500  items-center justify-center text-center w-60 py-1.5 mt-4 rounded-full font-bold">
            <button className="pr-2 text-white">Explore Our Collection</button>
            <img className="w-6 h-6 color mt-1" src={right} alt="" />
          </div>
          <p className="text-orange-500 font-bold text-xl pt-4 pl-2">
            Better Shoes, Brightter Days
          </p>
        </div>

        <div className="">
          <img className="w-270 h-80" src={about1} alt="" />
        </div>
      </div>

      <div className="flex w-auto gap-10 pt-4 px-4 py-4 m-4 rounded-xl">
        <img className="w-140 h-82 rounded-3xl" src={legs} alt="" />

        <div className="w-1/2 pl-1 ">
          <p className="font-bold text-md text-orange-500">OUR STORY</p>
          <h1 className="font-bold text-2xl">
            It Started With a<br />
            Love for Footwear
          </h1>
          <p className="text-gray-500 font-semibold w-140 pt-1">
            We started with a simple passion for footwear and a vision to bring
            style, comfort, and quality together. Our goal is to make every step
            special by offering trendy designs and shoes that perfectly match
            your lifestyle. From everyday essentials to stylish sneakers, we
            believe everyone deserves the perfect pair.
          </p>
          <p className="text-gray-500 font-semibold w-140 pt-3">
            our love for footwear has grown into a customer satisfaction. We
            focus on providing quality products affordable prices, and a smooth
            experience.
          </p>
          <div className="flex border-2 border-orange-500  items-center justify-center text-center w-40 py-1 mt-4 rounded-full font-bold">
            <button className="text-orange-500 pr-2">Our Journey</button>
            <img className="w-6 h-6 mt-1" src={right1} alt="" />
          </div>
        </div>
      </div>

      <div className="h-75 rounded-b-2xl bg-gray-200 rounded-t-2xl m-4">
        <h1 className="font-bold text-sm text-center text-orange-500 pt-2">
          ──── WHAT WE BELIEVE ────
        </h1>
        <h2 className="font-bold text-3xl text-center">More Than Just Shoes</h2>
        <p className="font-semibold text-sm text-center w-140 pt-2 mx-auto text-gray-500">
          Have a Question, suggestion or just want to say hello? We'd love to
          hear from you. Feel free to reach out to us anytime!
        </p>
        <div className="flex justify-evenly w-290 mx-auto mt-4 ">
          <div className=" flex flex-col items-center justify-center bg-white h-35 w-60 rounded-xl mx-2 my-2 border-2 border-gray-300">
            <div className="bg-orange-200 rounded-full p-2">
              <img className="h-7 w-7" src={cloud} alt="" />
            </div>
            <h1 className="font-bold text-center pt-2">Comfort</h1>
            <p className="text-gray-600 text-sm text-center">
              Feel relaxed and <br />
              comfortable all day long.
            </p>
          </div>

          <div className=" flex flex-col items-center justify-center bg-white h-35 w-60 rounded-xl mx-2 my-2 border-2 border-gray-300">
            <div className="bg-orange-200 rounded-full p-2">
              <img className="h-7 w-7" src={shield} alt="" />
            </div>
            <h1 className="font-bold text-center pt-2">Quality</h1>
            <p className="text-gray-600 text-sm text-center">
              Premium quality made for <br />
              everyday wear.
            </p>
          </div>

          <div className=" flex flex-col items-center justify-center bg-white h-35 w-60 rounded-xl mx-2 my-2 border-2 border-gray-300">
            <div className="bg-orange-200 rounded-full p-2">
              <img className="h-7 w-7" src={star} alt="" />
            </div>
            <h1 className="font-bold text-center pt-2">Style</h1>
            <p className="text-gray-600 text-sm text-center">
              Stay trendy with every <br /> step you take.
            </p>
          </div>

          <div className=" flex flex-col items-center justify-center bg-white h-35 w-60 rounded-xl mx-2 my-2 border-2 border-gray-300 ">
            <div className="bg-orange-200 rounded-full p-2">
              <img className="h-7 w-7" src={heart} alt="" />
            </div>
            <h1 className="font-bold text-center pt-2">Authenticity</h1>
            <p className="text-gray-600 text-sm text-center">
              100% genuine products <br /> you can trust.
            </p>
          </div>
        </div>
      </div>

      <div className="flex w-auto gap-5 pt-4 px-4 py-4 m-4 bg-gray-200 rounded-xl">
        <div className="w-120 pl-8 ">
          <p className="font-bold text-sm text-orange-500 pt-3">
            ──WHAT MAKES US DIFFERENT
          </p>
          <h1 className="font-bold text-3xl pt-2">The StepZone Advantage</h1>
          <p className="text-gray-500 font-semibold w-100 pt-3">
            We bring you the perfect combination of quality, and style. Explore
            trendy footwear, enjoy affordable prices, and experience & shopping
            every step.
          </p>
          <div className="flex bg-orange-500  items-center justify-center text-center w-60 py-1.5 mt-4 rounded-full font-bold">
            <button className="pr-2 text-white">Why Choose Us</button>
            <img className="w-6 h-6 color mt-1" src={right} alt="" />
          </div>
        </div>

        <div className="flex gap-4">
          <div className="bg-red-200 h-57 w-45 rounded-xl">
            <img className="w-full h-30 rounded-t-xl" src={material} alt="" />
            <h2 className="font-bold pt-2 text-sm text-center">
              Premium Materials
            </h2>
            <p className="text-sm text-center pt-1">
              Made with high-quality
              <br />
              materials for the lasting <br /> all over durability.
            </p>
          </div>
          <div className="bg-red-200 h-57 w-45 rounded-xl">
            {" "}
            <img className="w-full h-30 rounded-t-xl" src={modern} alt="" />
            <h2 className="font-bold pt-2 text-sm text-center">
              Everyday Comfort
            </h2>
            <p className="text-sm text-center pt-1">
              Enjoy all-day comfort
              <br /> with every step that <br />
              you take.
            </p>{" "}
          </div>
          <div className="bg-red-200 h-57 w-45 rounded-xl">
            {" "}
            <img className="w-full h-30 rounded-t-xl" src={comfort} alt="" />
            <h2 className="font-bold pt-2 text-sm text-center">
              Modern Design
            </h2>
            <p className="text-sm text-center pt-1">
              Discover trendy designs
              <br /> that all match your <br /> unique style.
            </p>{" "}
          </div>
          <div className="bg-red-200 h-57 w-45 rounded-xl">
            {" "}
            <img className="w-full h-30 rounded-t-xl" src={delivery} alt="" />
            <h2 className="font-bold pt-2 text-sm text-center">
              Reliable Delivery
            </h2>
            <p className="text-sm text-center pt-1">
              Get your favourite
              <br /> footwear delivered <br /> with safety and on time.
            </p>{" "}
          </div>
        </div>
      </div>

      <div className="flex w-auto gap-5 pt-4 px-4 py-4 m-4rounded-xl">
        <div className="w-120 pl-8 ">
          <p className="font-bold text-sm text-orange-500 pt-3">
            * Numbers That Matters
          </p>
          <h1 className="font-bold text-3xl">Our Impact</h1>
          <p className="text-gray-500 font-semibold w-100 pt-3">
            We believe in delivering quality, comfort, with every step. Our goal
            is to make every customer feels like confident and happy.
          </p>
        </div>
        <div className="flex justify-evenly w-290 mx-auto mt ">
          <div className="bg-gray-100 flex flex-col items-center justify-center h-35 w-40 rounded-xl mx-2 my-2 border-2 border-gray-300">
            <div className="bg-orange-200 rounded-full p-2">
              <img className="h-4 w-4" src={bulb} alt="" />
            </div>
            <h1 className="font-bold text-center text-orange-500">10K+</h1>
            <p className="text-gray-600 text-sm text-center font-semibold">
              Happy Customers
            </p>
          </div>

          <div className=" bg-gray-100 flex flex-col items-center justify-center h-35 w-40 rounded-xl mx-2 my-2 border-2 border-gray-300">
            <div className="bg-orange-200 rounded-full p-2">
              <img className="h-4 w-4" src={diamond} alt="" />
            </div>
            <h1 className="font-bold text-center text-orange-500">50+</h1>
            <p className="text-gray-600 text-sm text-center font-semibold">
              Unique Styles
            </p>
          </div>

          <div className="bg-gray-100 flex flex-col items-center justify-center h-35 w-40 rounded-xl mx-2 my-2 border-2 border-gray-300">
            <div className="bg-orange-200 rounded-full p-2">
              <img className="h-4 w-4" src={star} alt="" />
            </div>
            <h1 className="font-bold text-center text-orange-500">4.9/5</h1>
            <p className="text-gray-600 text-sm text-center font-semibold">
              Average Rating
            </p>
          </div>

          <div className="bg-gray-100 flex flex-col items-center justify-center h-35 w-40 rounded-xl mx-2 my-2 border-2 border-gray-300 ">
            <div className="bg-orange-200 rounded-full p-2">
              <img className="h-4 w-4" src={heart} alt="" />
            </div>
            <h1 className="font-bold text-center pt-2 text-orange-500">100%</h1>
            <p className="text-gray-600 text-sm text-center font-semibold">
              Passion
            </p>
          </div>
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

export default About;
