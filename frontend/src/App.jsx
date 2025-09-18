import React from "react";
import { Routes } from "react-router";
import { Route } from "react-router";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import NoteDetailPage from "./pages/NoteDetailPage";
// import toast from "react-hot-toast";

const App = () => {
  return (
    <div
      className="relative h-full w-ful"
      data-theme="sunset"
      style={{
        background: `radial-gradient(
          125% 125% at 50% 10%,      /* lift center up */
          #1a1a1a 0%,                /* dark center */
          #0d0d0d 50%,               /* mid dark */
          #000000 65%,               /* deep black */
          rgba(255,107,107,0.15) 75%, /* soft subtle red-orange glow */
          rgba(255,159,28,0.15) 85%   /* soft subtle orange at bottom */
        )`,
      }}
    >
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]"></div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/note/:id" element={<NoteDetailPage />} />
      </Routes>
    </div>
  );
};

export default App;
