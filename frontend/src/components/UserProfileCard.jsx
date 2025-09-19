// src/components/UserProfileCard.jsx
import React from "react";
import { useUser, UserButton } from "@clerk/clerk-react";

const UserProfileCard = () => {
  const { user } = useUser();

  if (!user) return null; // don't render until user loads

  return (
    <div className="flex items-center gap-4 p-4 bg-base-200 rounded-2xl shadow-md">
      {/* Clerk Avatar */}
      <img
        src={user.imageUrl}
        alt="User Avatar"
        className="w-12 h-12 rounded-full border-2 border-primary shadow-md"
      />

      {/* User Info */}
      <div>
        <h2 className="text-lg font-semibold text-base-content">
          {user.fullName || "Anonymous"}
        </h2>
        <p className="text-sm text-base-content/70">
          {user.primaryEmailAddress?.emailAddress}
        </p>
      </div>

      {/* Clerk’s built-in user button (dropdown for sign out, manage account) */}
      <div className="ml-auto">
        <UserButton afterSignOutUrl="/" />
      </div>
    </div>
  );
};

export default UserProfileCard;
