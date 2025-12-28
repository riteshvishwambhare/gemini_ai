import React, { useContext } from "react";
import {useState} from "react";
import { Context } from "../context/Context";
const SideBar = () => {

  const [ extended , setExtended] = useState(false)
  const { onsent , prevPrompts, setPrevPrompts} = useContext(Context)

   const loadPrompts = async ( prompt) =>{
    setRecentPrompt(prompt);
    await onsent(prompt)
   }
  return (

    <div className="h-screen w-auto p-8 bg-zinc-100 border-r border-zinc-300 px-4 py-4 flex flex-col justify-between">

      {/* TOP SECTION */}
      <div>
        {/* Menu icon */}
        <div className="mb-4">
          <i onClick={()=> setExtended(prev => !prev)} className="fa-solid fa-bars text-zinc-700 text-lg"></i>
        </div>

        {/* New Chat button */}
        <button className="w-full mb-6">
          <div className="flex items-center gap-2 px-4 py-2 bg-zinc-200 rounded-3xl text-sm text-zinc-700">
            <i className="fa-solid fa-plus text-sm"></i>
           {extended?<span>New Chat</span>:null}
          </div>
        </button>

        {/* Recent */}
         {extended && (
          <div>
            <p className="text-xs text-zinc-500 mb-2">Recent</p>
            {prevPrompts.map((item , index)=> {
              return(
                <div onClick={() => loadPrompts(item)} className="flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-zinc-200 cursor-pointer">
              <i className="fa-regular fa-message text-zinc-600 text-sm" />
              <span className="text-sm text-zinc-700 truncate">
               {item.slice(0 , 18)}...
              </span>
            </div>
              )
            })}
            
          </div>
        )}
      </div>

      {/* BOTTOM SECTION */}
      <div className="space-y-3 text-sm text-zinc-700">

        <div className="flex items-center gap-3 cursor-pointer hover:bg-zinc-200 px-2 py-2 rounded-lg">
          <i className="fa-regular fa-circle-question"></i>
          {extended?<span>Help</span>:null}
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:bg-zinc-200 px-2 py-2 rounded-lg">
          <i className="fa-solid fa-clock-rotate-left"></i>
          {extended?<span>Activity</span>:null}
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:bg-zinc-200 px-2 py-2 rounded-lg">
          <i className="fa-solid fa-gear"></i>
           {extended?<span>Setting</span>:null}
        </div>

      </div>
    </div>
  );
};

export default SideBar;
