import React, { useState } from "react";
import useApps from "../Hooks/useApps";
import AppCard from "../Components/AppCard";
import SkletonLoder from "../Components/SkletonLoder";

const Allapps = () => {
  const { apps, loading, error } = useApps();
  const [search, setSearch] = useState("");

  const term = search.trim().toLocaleLowerCase();
  const searchedApps = term
    ? apps.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : apps;
  return (
    <div>
      <div className="flex justify-between py-3 items-center p-4 mx-auto">
        <h1 className="text-xl font-semibold">
          All Apps{" "}
          <span className="text-sm text-gray-500">
            ({searchedApps.length}) Apps Found.
          </span>
        </h1>
        <label className="input">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder="Search Your App here"
          />
        </label>
      </div>
      {loading ? (
        <SkletonLoder count={15} />
      ) : (
        <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 mt-10 gap-4">
          {searchedApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Allapps;
