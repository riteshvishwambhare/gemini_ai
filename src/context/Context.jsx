import React, { createContext, useState } from "react";
import runChat from "../config/Config";

export const Context = createContext();

const ContextProvider = (props) => {

  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  // typing animation
  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 40 * index);
  };

  const newChat = () =>{
    setLoading(false);
    setShowResult(false)
  }

  const onSent = async (prompt) => {
    setResultData("");
    setLoading(true);
    setShowResult(true);
    let response;

    if (prompt !== undefined) {
      // store sidebar-clicked prompt
      setPrevPrompts(prev => [...prev, prompt]);
      response = await runChat(prompt);
      setRecentPrompt(prompt);
      
    } else {
      // store input prompt
      setPrevPrompts(prev => [...prev, input]);
      setRecentPrompt(input);
      response = await runChat(input);
    }

    // markdown → bold text (MOVED INSIDE onSent)
    let newResponse = response
      .replace(/^### (.*$)/gim, "<b>$1</b>")
      .replace(/^## (.*$)/gim, "<b>$1</b>")
      .replace(/^# (.*$)/gim, "<b>$1</b>")
      .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
      .replace(/\*/g, "")
      .replace(/---/g, "")
      .replace(/_/g, "")
      .replace(/`/g, "")
      .replace(/\n{2,}/g, "<br/>")
      .replace(/\n/g, " ");

    // animate word-by-word
    let newResponseArray = newResponse.split(" ");
    for (let i = 0; i < newResponseArray.length; i++) {
      delayPara(i, newResponseArray[i] + " ");
    }

    setLoading(false);
    setInput("");
  };

  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;
