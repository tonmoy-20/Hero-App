import React from "react";
import { Link } from "react-router";
import AppCard from "../Components/AppCard";
import Banner from "../AppCard/Banner";
import Hero from "../AppCard/Hero";
import Afterhero from "../AppCard/Afterhero";
import useApps from "../Hooks/useApps";
import SkletonLoder from "../Components/SkletonLoder";

const Home = () => {
  const { apps, loading, error } = useApps();
  console.log();

  const featuredApp = apps.slice(0, 6);

  return (
    <div className=" ">
      <Banner />
      <Hero />
      <Afterhero />
      <div>
        <div className="text-center space-y-5 py-8">
          <h1 className="text-4xl font-bold">Trending Apps</h1>
          <p className="text-gray-400 ">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
        {loading ? (
          <SkletonLoder />
        ) : (
          <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 mt-10 gap-4">
            {featuredApp.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        )}

        <div className="flex justify-center py-6  mx-auto">
          <Link className=" btn btn-outline" to="/apps">
            Show All
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
