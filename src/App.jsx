import { useState } from "react";
import InfomModal from "./components/InfoModal";

export default function App() {
  const [count, setCount] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [like, setLike] = useState(true);
  const [light, setLight] = useState(false);
  const [passwordType, setPasswordType] = useState(false);
  function handleIncrease() {
    setCount((prev) => prev + 1);
    // console.log(count);
  }

  function handleDecrease() {
    setCount((prev) => prev - 1);
  }

  function handleReset() {
    setCount(0);
  }

  function handleInfoModal() {
    setShowModal((prev) => !prev);
  }

  function handleLike() {
    setLike((prev) => !prev);
  }
  function handleLight() {
    setLight((prev) => !prev);
  }

  function handlePasswordType() {
    setPasswordType((prev) => !prev);
  }

  return (
    <>
      <div className=" flex flex-col itrms-center p-5 justify-center gap-3 text-xl">
        <h2 className="text-3xl font-medium">The count is: {count}</h2>
        <div className="flex gap-3">
          {" "}
          <button
            className="px-2 bg-green-400 rounded-[8px] cursor-pointer"
            onClick={handleDecrease}
          >
            Decrease
          </button>
          <button
            className="px-2 bg-blue-400  rounded-[8px] cursor-pointer"
            onClick={handleIncrease}
          >
            Increase
          </button>
          <button
            className="px-2 bg-gray-300 rounded-[8px]"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>

      <button
        className="p-3 bg-red-500 rounded-[8px] m-3 absolute top-2 right-2 w-[130px]"
        onClick={handleInfoModal}
      >
        {showModal ? "hide modal" : "show modal"}
      </button>

      {showModal && <InfomModal />}

      <div className="flex justify-center gap-10 m-[30px]">
        <button
          className="px-5 bg-green-400 rounded-[8px] w-[200px] h-[100px]"
          onClick={handleLike}
        >
          {like ? "Like❤️" : "Unlike💔"}
        </button>
      </div>

      <button
        className={` ${
          light ? "bg-amber-300" : "text-white bg-black"
        } mt-[50px] mx-[300px] p-3 rounded-[10px] bg-amber-200`}
        onClick={handleLight}
      >
        {" "}
        {light ? "The light is ON💡" : "The light is OFF⚫"}
      </button>

      <div className="ml-[300px] mt-[70px]">
        <input
          type={`${passwordType ? "text" : "password"}`}
          placeholder="Enter Password"
        />
        <button
          className="ml-[10px] bg-amber-500 rounded-[8px] text-white p-[10px] w-50"
          onClick={handlePasswordType}
        >
          {passwordType ? "Hide Password" : "Show Password"}
        </button>
      </div>
    </>
  );
} 
 