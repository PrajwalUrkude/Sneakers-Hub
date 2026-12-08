import React from "react";

const leftcontent = () => {
  return (
    <div className="h-98 w-1/2 pl-18">
      <h3 className="text-orange-500 font-semibold p-2">Our Summer Collections</h3>

      <h1 className="font-bold text-5xl pb-4">
        Life Is Better In <br /><span className="text-orange-500">Running</span> Shoes
      </h1>
      <div className="flex pb-4">
        <input className="w-50 pr-2 bg-white pl-1 py-0.5 border-white outline-none" type="text" placeholder="Enter Product Name" />
        <button className="bg-orange-500 px-2  rounded-r-sm font-semibold text-white">Search Now</button>
      </div>
      <h2 className="w-98 font-medium">Discover the perfect blend of comfort, quality, and style with our exclusive shoe collection. From casual everyday wear to sporty sneakers and trendy footwear, we have something for everyone.
      </h2>
      <div className="flex justify-evenly mr-38 pt-4">
        <div >
          <h1 className="font-bold text-2xl">1K+</h1>
          <h2 className="font-semibold">Brands</h2>
        </div>
        <div>
          <h1 className="font-bold text-2xl">500+</h1>
          <h2 className="font-semibold">Shops</h2>
        </div>
        <div>
          <h1 className="font-bold text-2xl">350K+</h1>
          <h2 className="font-semibold">Customers</h2>
        </div>
      </div>
    </div>
  );
};

export default leftcontent;
