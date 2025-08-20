import React from "react";

function Footer() {
  return (
    <div className="w-full flex justify-between text-white mt-4">
      <p>Filters: </p>
      <div className="flex gap-2">
        <button className="bg-gray-500 border-none px-4 py-1 rounded-xl hover:bg-gray-600 transition-colors text-orange-500">
          All
        </button>
        <button className="bg-gray-500 border-none px-4 py-1 rounded-xl hover:bg-gray-600 transition-colors">
          Pending
        </button>
        <button className="bg-gray-500 border-none px-4 py-1 rounded-xl hover:bg-gray-600 transition-colors">
          Completed
        </button>
      </div>
    </div>
  );
}

export default Footer;
