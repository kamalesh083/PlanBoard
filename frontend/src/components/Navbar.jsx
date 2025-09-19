import { PlusIcon } from "lucide-react";
import React from "react";
import { Link } from "react-router";
import UserProfileCard from "./UserProfileCard";

export const Navbar = () => {
  return (
    <header className="bg-base-300 border-b border-base-content/10 shadow-md">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo / Title */}
          <h1 className="text-3xl font-bold text-primary font-mono tracking-tighter">
            PlanBoard
          </h1>

          {/* Right section: New Note + User */}
          <div className="flex items-center gap-6">
            <Link
              to={"/create"}
              className="btn btn-primary flex items-center gap-2"
            >
              <PlusIcon className="size-5" />
              <span className="hidden sm:inline-block">New Note</span>
            </Link>

            {/* User Avatar/Profile */}
            <UserProfileCard />
          </div>
        </div>
      </div>
    </header>
  );
};
