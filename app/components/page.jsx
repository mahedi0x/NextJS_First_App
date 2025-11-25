"use client";

const Button = () => {
  return (
    <div className="mt-5">
      <button
        onClick={() => console.log("Click Me Mahedi...")}
        className="btn btn-warning bg-amber-500 px-10 py-2 rounded-2xl cursor-pointer"
      >
        Click Me
      </button>
    </div>
  );
};

export default Button;
