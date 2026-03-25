import { useState } from "react";

const CounterApp = () => {
  
  const [count, setCount] = useState(0);

  const handleClick = () => {
    if(count<7){
        setCount(count + 1);
    }
  };

  return (
    <div className="p-4" >
      
      {/* Task 1 UI */}
      <h1 className="font-bold text-2xl">
        Total Clicks: {count}
      </h1>

      {/* Task 2 Buttons */}
      <div >
        <button className="border rounded py-2 px-5 font-semibold m-2 "
          onClick={handleClick}
        >
          Like
        </button>

        <button className="border rounded py-2 px-5 font-semibold m-2 "
          onClick={handleClick}
        >
          Share
        </button>

        <button className="border rounded py-2 px-5 font-semibold m-2 "
          onClick={handleClick} >
          Subscribe
        </button>
      </div>

    </div>
  );
};

export default CounterApp;
