import React, { useContext, useState } from "react";
import { Context } from "../context/Context";

const SideBar = () => {
  const [extended, setExtended] = useState(false);
  const { onSent, prevPrompts , newChat } = useContext(Context);

  const loadPrompts = async (prompt) => {
    await onSent(prompt);
  };

  return (
    <div className="h-screen bg-zinc-100 border-r border-zinc-300 px-4 py-4 flex flex-col justify-between w-16 sm:w-20 md:w-auto  ">

      {/* TOP */}
      <div>
        <div className="mb-4">
          <i
            onClick={() => setExtended(prev => !prev)}
            className="fa-solid fa-bars text-zinc-700 text-lg cursor-pointer sm:text-xl"
          />
        </div>

        <div className="mb-6">
          <div onClick={() => newChat()} className="flex items-center gap-2 px-4 py-2 bg-zinc-200 rounded-3xl text-sm text-zinc-700 cursor-pointer justify-center md:justify-start">
            <i className="fa-solid fa-plus text-sm" />
            {extended && <span>New Chat</span>}
          </div>
        </div>

        {extended && (
          <div>
            <p className="text-xs text-zinc-500 mb-2 animate-fade-in hidden md:block">Recent</p>

            {prevPrompts.map((item, index) => (
              <div
                key={index}
                onClick={() => loadPrompts(item)}
                className="flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-zinc-200 cursor-pointer justify-center md:justify-start"
              >
                <i className="fa-regular fa-message text-zinc-600 text-sm" />
                <span className="text-sm text-zinc-700 truncate">
                  {item.slice(0, 18)}...
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* BOTTOM */}
      <div className="space-y-3 text-sm text-zinc-700">
        <div className="flex items-center gap-3 hover:bg-zinc-200 px-2 py-2 rounded-lg cursor-pointer  justify-center md:justify-start">
          <i className="fa-regular fa-circle-question" />
          {extended && <span>Help</span>}
        </div>

        <div className="flex items-center gap-3 hover:bg-zinc-200 px-2 py-2 rounded-lg cursor-pointer  justify-center md:justify-start">
          <i className="fa-solid fa-clock-rotate-left" />
          {extended && <span>Activity</span>}
        </div>

        <div className="flex items-center gap-3 hover:bg-zinc-200 px-2 py-2 rounded-lg cursor-pointer ">
          <i className="fa-solid fa-gear" />
          {extended && <span>Setting</span>}
        </div>
      </div>
    </div>
  );
};

export default SideBar;
