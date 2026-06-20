import React from "react";

const ProgressBar = ({ name, score }) => {
  let width = "10vw";

  return (
    <div className="p-[15px] rounded-lg progressbar w-full h-[45px] " style={{           borderLeft: `5px solid ${score < 50 ? "#EF4444" : score < 70 ? "#EAB308" : "#22C55E"}`}}>
      <div className="flex items-center justify-between">
        <p className="text-gray-400 text-[15px] font-[700]">{name}</p>
        <p className="text-gray-400 text-[15px] font-[700]">{score}</p>
      </div>
      <div className="progress ">
        <div className="bg w-full h-[8px] rounded-[30px] bg-[#1F1F2E] mt-2 relative">
          <div
            style={{
              width: score + "%"
   
            }}
            className={`score absolute left-0 top-0  h-[8px] rounded-[30px] ${score < 50 ? "bg-red-600" : score < 70 ? "bg-yellow-500" : "bg-green-500"}`}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
