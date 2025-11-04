import { ArrowDownToLine, Star } from "lucide-react";
import React from "react";
import { Link } from "react-router";

const AppCard = ({ app }) => {
  return (
    <div>
      <Link to={`/apps/${app.id}`}>
        <div className="card bg-base-100 w-96 border shadow-sm hover:scale-103 transition ease-in-out">
          <figure className="h-48 overflow-hidden px-10 pt-10">
            <img
              src={app.image}
              alt="Shoes"
              className="rounded-xl w-full object-cover mt-5"
            />
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title">{app.title}</h2>

            <div className="card-actions flex justify-between items-center gap-50 mt-5">
              <Link className="flex items-center font-semibold bg-[#f1f5e8] p-1 text-green-400 rounded ">
                <ArrowDownToLine /> <h2>9M</h2>
              </Link>
              <Link className="flex items-center font-semibold bg-[#fff0e1] p-1 text-[#ff8811] rounded">
                <Star /> <h2>5</h2>
              </Link>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default AppCard;
