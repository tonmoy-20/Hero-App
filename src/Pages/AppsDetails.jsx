import React, { useState } from "react";
import { Link, useParams } from "react-router";
import useApps from "../Hooks/useApps";
import imgDownload from "../assets/icon-downloads.png";
import imgrating from "../assets/icon-ratings.png";
import imgReviw from "../assets/icon-review.png";
const AppsDetails = () => {
  const { id } = useParams();
  const { apps, loading } = useApps();
  const [insta, setInsta] = useState(false);

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  const app = apps.find((a) => String(a.id) === id);

  if (!app) {
    return (
      <div className="text-center flex justify-center mt-10 ">
        <img src={"/App-Error.png"} alt="" />
      </div>
    );
  }

  const totalRatings = app?.ratings?.reduce((sum, item) => sum + item.count, 0);

  const handleAddToInstall = () => {
    const existingList = JSON.parse(localStorage.getItem("installed"));
    console.log(existingList);
    let updatedList = [];
    if (existingList) {
      const isDuplicate = existingList.some((a) => a.id === app.id);
      if (isDuplicate) return alert("Installed");
      updatedList = [...existingList, app];
    } else {
      updatedList.push(app);
    }
    localStorage.setItem("installed", JSON.stringify(updatedList));
  };

  return (
    <div className="max-w-screen mx-auto p-6 bg-gray-100 shadow-lg rounded">
      {/* Header */}
      <div className="flex items-center gap-4 border-b pb-4">
        <img
          src={app.image}
          alt={app.title}
          className="w-20 h-20 rounded-xl object-cover"
        />
        <div>
          <h1 className="text-2xl font-semibold">{app.title}</h1>
          <p className="text-gray-500">
            Developed by{" "}
            <span className="text-blue-600 font-medium">{app.companyName}</span>
          </p>
          <div className="mt-2 flex items-center gap-4">
            <div className="space-y-2">
              <img className="w-50% mx-auto" src={imgDownload} alt="" />
              <p className="text-sm text-center flex text-gray-600">
                Downloads
              </p>

              <p className="font-bold text-2xl">
                {(app.downloads / 1_000_000).toFixed(1)}M
              </p>
            </div>
            <div className="items-center space-y-2">
              <img className="w-50% mx-auto" src={imgrating} alt="" />
              <p className="text-sm text-gray-600">Average Rating</p>
              <p className="font-bold text-2xl  ml-4">{app.ratingAvg}</p>
            </div>
            <div className="space-y-2">
              <img className="w-50% mx-auto" src={imgReviw} alt="" />
              <p className="text-sm text-gray-600">Total Reviews</p>
              <p className="font-bold text-2xl">
                {(app.reviews / 1000).toFixed(1)}K
              </p>
            </div>
          </div>
          <button
            onClick={handleAddToInstall}
            className="btn bg-green-400 mt-2 text-white"
          >
            Install ({app.size}MB)
          </button>
        </div>
      </div>

      {/* Ratings */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-2">Ratings</h2>
        {app.ratings
          .slice()
          .reverse()
          .map((rating) => (
            <div key={rating.name} className="flex items-center gap-3 mb-1">
              <span className="w-14 text-sm">{rating.name}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-orange-400 h-full"
                  style={{
                    width: `${(rating.count / totalRatings) * 100}%`,
                  }}
                ></div>
              </div>
              <span className="text-sm text-gray-600">
                {Math.round((rating.count / totalRatings) * 100)}%
              </span>
            </div>
          ))}
      </div>

      {/* Description */}
      <div className="mt-6 border-t pt-4">
        <h2 className="text-lg font-semibold mb-2">Description</h2>
        <p className="text-gray-700 ">
          This focus app takes the proven Pomodoro technique and makes it even
          more practical for modern lifestyles. Instead of just setting a timer,
          it builds a complete environment for deep work, minimizing
          distractions and maximizing concentration. Users can create custom
          work and break intervals, track how many sessions they complete each
          day, and review detailed statistics about their focus habits over
          time. The design is minimal and calming, reducing cognitive load so
          you can focus entirely on the task at hand. Notifications gently let
          you know when to pause and when to resume, helping you maintain a
          healthy rhythm between work and rest. A unique feature of this app is
          the integration of task lists with timers. You can assign each task to
          a specific Pomodoro session, making your schedule more structured. The
          built-in analytics show not only how much time you’ve worked but also
          which tasks consumed the most energy. This allows you to reflect on
          your efficiency and adjust your workflow accordingly. The app also
          includes optional background sounds such as white noise, nature
          sounds, or instrumental music to create a distraction-free atmosphere.
          For people who struggle with procrastination, the app provides
          motivational streaks and achievements. Completing multiple Pomodoro
          sessions unlocks milestones, giving a sense of accomplishment. This
          gamified approach makes focusing more engaging and less like a chore.
          Whether you’re studying for exams, coding, writing, or handling office
          work, the app adapts to your routine. By combining focus tracking,
          task management, and motivational tools, this Pomodoro app ensures
          that you not only work harder but also smarter. It is a personal
          trainer for your brain, keeping you disciplined, refreshed, and
          productive throughout the day.
        </p>
      </div>
    </div>
  );
};

export default AppsDetails;
