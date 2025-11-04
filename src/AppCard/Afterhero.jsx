import React from "react";

const Afterhero = () => {
  return (
    <section className="w-full max-w-screen-4xl py-16 px-5   text-white bg-gradient-to-r from-blue-600 to-purple-700 ">
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold ">
          Trusted by Millions, Built for You
        </h2>
      </div>

      {/* Cards Container */}
      <div className="container  flex flex-col md:flex-row justify-center gap-8 ">
        {/* Card 1 */}
        <div className="card  rounded-xl p-6 text-center w-full md:w-1/3">
          <p className="">Total Downloads</p>
          <h1 className="font-bold text-3xl ">29.6M</h1>
          <p className=" font-semibold mt-2">21% More Than Last Month</p>
        </div>

        {/* Card 2 */}
        <div className="card  rounded-xl p-6 text-center w-full md:w-1/3">
          <p className="">Total Reviews</p>
          <h1 className="font-bold text-3xl ">906K</h1>
          <p className=" font-semibold mt-2">46% More Than Last Month</p>
        </div>

        {/* Card 3 */}
        <div className="card  rounded-xl p-6 text-center w-full md:w-1/3">
          <p className="">Active Apps</p>
          <h1 className="font-bold text-3xl ">132+</h1>
          <p className=" font-semibold mt-2">31 More will Launch</p>
        </div>
      </div>
    </section>
  );
};

export default Afterhero;
