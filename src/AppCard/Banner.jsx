import React from "react";

const Banner = () => {
  return (
    <div>
      <section className="max-w-screen mx-auto max-h-[500px] space-y-6">
        <h1 className="text-6xl font-bold text-center ">
          We Build <br /> <span className="text-[#9f62f2]">Productive </span>
          Apps
        </h1>
        <p className="text-gray-600 text-center mx-auto">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br /> Our goal is to turn your
          ideas into digital experiences that truly make an impact.
        </p>
        <div className="flex justify-center items-center gap-5 mx-auto">
          <a
            href="https://play.google.com/store/games?hl=en"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline
          
    
          font-bold flex items-center p-2 gap-2 hover:scale-104"
          >
            <img src={"/playstore.png"} alt="" />
            Play Store
          </a>
          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline
          
    
          font-bold flex items-center p-2 gap-2 hover:scale-104"
          >
            <img src={"/Appstore.png"} alt="" />
            App Store
          </a>
        </div>
      </section>
    </div>
  );
};

export default Banner;
