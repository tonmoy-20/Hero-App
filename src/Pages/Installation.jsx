import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const Installation = () => {
  const [installed, setInstalled] = useState([]);

  const [sortOrder, setSortOrder] = useState("none");

  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("installed"));
    if (savedList) setInstalled(savedList);
  }, []);
  if (!installed.length)
    return (
      <div>
        <p className="text-6xl text-center font-bold text-blue-400">
          No Data Found !
        </p>

        <div className="flex justify-center mt-5 ">
          <Link to={"/"} className=" btn  btn-outline ">
            Go back
          </Link>
        </div>
      </div>
    );

  const sortedItems = (() => {
    if (sortOrder === "price-asc") {
      return [...installed].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-des") {
      return [...installed].sort((a, b) => b.price - a.price);
    } else {
      return installed;
    }
  })();

  const handleRemove = (id) => {
    let updatedList = installed.filter((item) => item.id !== id);
    setInstalled(updatedList);
    localStorage.setItem("installed", JSON.stringify(updatedList));
  };

  return (
    <div>
      <div className="flex justify-between py-3 items-center p-4 mx-auto">
        <h1 className=" text-xl font-semibold">
          Installed Apps{" "}
          <span className=" text-sm text-gray-500">
            ({sortedItems.length}){" "}
          </span>
        </h1>
        <label className="form-control w-full max-w-xs">
          <select
            className="select select-bordered"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Sort by </option>
            <option value="price-asc">Low-&gt;High</option>
            <option value="price-des">High-&gt;Low</option>
          </select>
        </label>
      </div>
      <div className="space-y-4 ">
        {sortedItems.map((a) => (
          <div
            key={a.id}
            className=" card card-side  shadow-lg border border-black-400 bg-gray-100 "
          >
            <figure className="h-45 overflow-hidden flex justify-center items-center">
              <img
                className="w-11/12 object-cover rounded bg-white shadow-lg"
                src={a.image}
                alt="Movie"
              />
            </figure>
            <div className="card-body">
              <h2 className=" font-bold text-2xl card-title">{a.title}</h2>
              <p className="font-semibold">{a.companyName}</p>
              <p className="font-semibold">{a.size} MB</p>
              <div className="card-actions justify-end">
                <button
                  onClick={() => handleRemove(a.id)}
                  className="btn btn-primary"
                >
                  Uninstall
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Installation;
