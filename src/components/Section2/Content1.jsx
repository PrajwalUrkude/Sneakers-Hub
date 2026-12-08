import React from "react";
import support from "../../img/rightbox.png";
import truck from "../../img/truck.png";
import help from "../../img/help.png";

function content1() {
  return (
    <div>
      <div className="bg-red-300 h-53 w-full rounded-b-3xl">
        <div className="flex justify-around pt-5">
          <div className="h-50 w-90 flex flex-col items-center text-center">
            <img className="w-27 h-17 pt-1" src={truck} alt="" />
            <h2 className="font-bold text-2xl pt-2">Free Delivery</h2>
            <p className="font-semibold text-sm w-78 pt-2">
              Enjoy free delivery on every order, right to your doorstep! Shop
              your favourite shoes without worrying about extra delivery
              charges.
            </p>
          </div>
          <div className="h-50 w-90 flex flex-col items-center text-center">
            <img className="w-17 h-17 pt-1" src={support} alt="" />
            <h2 className="font-bold text-2xl pt-2">Return Policy</h2>
            <p className="font-semibold text-sm w-78 pt-2">
              Shop with confidence with return policy! Not satisfied with your
              purchase? Return or exchange your shoes easily within return
              period
            </p>
          </div>
          <div className="h-50 w-90 flex flex-col items-center text-center">
            <img className="w-15 h-15 pt-1" src={help} alt="" />
            <h2 className="font-bold text-2xl pt-2">24/7 Support</h2>
            <p className="font-semibold text-sm w-78  pt-2">
              We're here for you 24/7 to help with all your questions and
              concerns! Get quick assistance anytime and enjoy a smooth shopping
              experience with us.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default content1;
