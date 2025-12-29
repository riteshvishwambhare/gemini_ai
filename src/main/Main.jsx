import React, { useContext } from "react";
import { Context } from "../context/Context";

const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
  } = useContext(Context);

  return (
    <div className="main flex flex-col h-screen w-full bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-4 text-zinc-600">
        <p className="text-lg sm:text-xl font-medium">Gemini</p>
        <i className="fa-solid fa-users text-lg sm:text-xl hidden sm:block"></i>
      </div>

      {/* Scrollable area */}
      <div className="max-w-[900px] mx-auto flex-1 overflow-y-auto no-scrollbar px-3 sm:px-2">
        {!showResult ? (
          <>
            {/* Greeting */}
            <div className="greet mt-10 sm:mt-12 mb-6 sm:mb-8 font-bold text-[#c4c7c5] px-4 sm:px-6 text-[28px] sm:text-[48px] md:text-[64px]">
              <p>
                <span>HELLO, DEV</span>
              </p>
              <p>HOW CAN I HELP YOU</p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-4 sm:px-6">
              <div className="relative p-4 rounded-xl bg-zinc-100 border border-zinc-300 hover:shadow-md cursor-pointer">
                <p className="text-sm sm:text-base">
                  Suggest beautiful places to see on an upcoming road trip
                </p>
                <i className="fa-regular fa-compass absolute bottom-4 right-4 text-lg sm:text-xl"></i>
              </div>

              <div className="relative p-4 rounded-xl bg-zinc-100 border border-zinc-300 hover:shadow-md cursor-pointer">
                <p className="text-sm sm:text-base">
                  Briefly summarize this concept: urban planning
                </p>
                <i className="fa-regular fa-lightbulb absolute bottom-4 right-4 text-lg sm:text-xl"></i>
              </div>

              <div className="relative p-4 rounded-xl bg-zinc-100 border border-zinc-300 hover:shadow-md cursor-pointer">
                <p className="text-sm sm:text-base">
                  Give healthy daily habits to improve mental focus
                </p>
                <i className="fa-regular fa-heart absolute bottom-4 right-4 text-lg sm:text-xl"></i>
              </div>

              <div className="relative p-4 rounded-xl bg-zinc-100 border border-zinc-300 hover:shadow-md cursor-pointer">
                <p className="text-sm sm:text-base">
                  Explain the basics of artificial intelligence in simple words
                </p>
                <i className="fa-solid fa-brain absolute bottom-4 right-4 text-lg sm:text-xl"></i>
              </div>
            </div>
          </>
        ) : (
          <div className="result px-4 sm:px-6 mt-6 sm:mt-8">
            {/* Result Title */}
            <div className="result-title flex items-center gap-3 mb-4">
              <i className="fa-solid fa-user text-lg sm:text-xl text-zinc-600"></i>
              <p className="font-medium text-sm sm:text-base">{recentPrompt}</p>
            </div>

            {/* Result Data */}
            <div className="result-data flex gap-3">
              <i className="fa-solid fa-robot text-lg sm:text-xl text-blue-500"></i>

              {loading ? (
                <div className="w-full flex flex-col gap-4 animate-pulse">
                  <div className="h-4 w-full rounded bg-gradient-to-r from-blue-200 via-red-300 to-zinc-200"></div>
                  <div className="h-4 w-full rounded bg-gradient-to-r from-blue-200 via-red-300 to-zinc-200"></div>
                  <div className="h-4 w-full rounded bg-gradient-to-r from-blue-200 via-red-300 to-zinc-200"></div>
                </div>
              ) : (
                <p
                  className="text-sm leading-7"
                  dangerouslySetInnerHTML={{ __html: resultData }}
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Input Area */}
      <div className="sticky bottom-0 left-0 w-full px-4 sm:px-6 py-3 sm:py-4 bg-white border-t border-zinc-300">
        <div className="flex items-center gap-3 rounded-xl border border-zinc-300 px-3 sm:px-4 py-2 sm:py-3 bg-zinc-200">
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder="Enter prompt here"
            className="flex-1 outline-none text-sm bg-transparent"
          />


          <div className="flex items-center gap-3 sm:gap-4 text-zinc-600">
            <i className="fa-solid fa-image cursor-pointer hover:text-black"></i>
            <i className="fa-solid fa-microphone cursor-pointer hover:text-black hidden sm:block"></i>
            <i
              onClick={() => onSent(input)}
              className="fa-solid fa-paper-plane cursor-pointer hover:text-black"
            ></i>
          </div>
        </div>

        <p className="mt-2 sm:mt-3 text-[10px] sm:text-xs text-zinc-500 text-center">
          Powered by Gemini AI. It may produce inaccurate information. Please use
          caution and verify responses.
        </p>
      </div>
    </div>
  );
};

export default Main;
