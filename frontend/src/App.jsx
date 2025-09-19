import React from "react";
import { Routes, Route } from "react-router";
import {
  ClerkProvider,
  SignedIn,
  SignedOut,
  RedirectToSignIn,
} from "@clerk/clerk-react";

import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import NoteDetailPage from "./pages/NoteDetailPage";

// Clerk Frontend API Key from your .env file
const clerkFrontendApi = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

const App = () => {
  return (
    <ClerkProvider publishableKey={clerkFrontendApi}>
      <div
        className="relative h-full w-full"
        data-theme="sunset"
        style={{
          background: `radial-gradient(
            125% 125% at 50% 10%,
            #1a1a1a 0%,
            #0d0d0d 50%,
            #000000 65%,
            rgba(255,107,107,0.15) 75%,
            rgba(255,159,28,0.15) 85%
          )`,
        }}
      >
        <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]"></div>

        {/* Show routes only when signed in */}
        <SignedIn>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/note/:id" element={<NoteDetailPage />} />
          </Routes>
        </SignedIn>

        {/* Redirect users to sign in if not authenticated */}
        <SignedOut>
          <RedirectToSignIn />
        </SignedOut>
      </div>
    </ClerkProvider>
  );
};

export default App;
