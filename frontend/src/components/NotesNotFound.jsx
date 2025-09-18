import React from "react";
import { FilePlusIcon } from "lucide-react";
import { useNavigate } from "react-router";

const NoNotesFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <div className="bg-base-100 shadow-lg rounded-2xl p-10 max-w-md">
        <div className="flex justify-center mb-6">
          <div className="p-6 bg-primary/10 rounded-full">
            <FilePlusIcon className="w-12 h-12 text-primary" />
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-3">No Notes Yet</h2>
        <p className="text-base-content/70 mb-6">
          It looks a little empty here... Start capturing your thoughts by
          creating your first note.
        </p>

        <button
          className="btn btn-primary gap-2 w-full"
          onClick={() => navigate("/create")}
        >
          <FilePlusIcon className="w-5 h-5" />
          Create Your First Note
        </button>
      </div>
    </div>
  );
};

export default NoNotesFound;
