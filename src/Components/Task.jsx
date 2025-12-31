import React from "react";

export default function Task({ message, status, index, handleStatus }) {
  return (
    <div
      style={{ boxShadow: "0 0 7px 7px rgba(0,0,0,.1)" }}
      className={`h-[47px] w-[50%] mx-auto my-3 flex justify-between items-center px-3 py-1 rounded-2xl ${
        status == "pending"
          ? "bg-gray-500"
          : status == "failed"
          ? "bg-red-500"
          : "bg-green-500"
      }`}
    >
      <div className="flex gap-7">
        <p className="font-bold text-white">{message}</p>
        <p className="font-bold text-white">Status : {status}</p>
      </div>
      <div className="flex gap-7">
        <button
        onClick={()=>handleStatus(index,'success')}
          style={{ transition: "all .5s " }}
          className="w-[100px] font-bold bg-green-500 text-white px-3 py-1 rounded-2xl cursor-pointer hover:w-[133px]"
        >
          Success
        </button>
        <button
        onClick={()=>handleStatus(index,'failed')}
         style={{transition:'all .5s'}} className="w-[100px] font-bold bg-red-500 text-white px-3 py-1 rounded-2xl cursor-pointer   hover:w-[133px]">
          Failed
        </button>
      </div>
    </div>
  );
}
