import { useState } from "react";
import { IoIosStar } from "react-icons/io";

const Ratings = ({ stars = 5 }) => {
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);

  return (
    <div className="flex gap-2 items-center">
      <p className="text-xl">Rating</p>
      <div className="flex gap-1 text-xl">
        {Array.from({ length: stars }, (_, i) => {
          // Determine if this star should be yellow
          const activeIndex = hovered ?? selected;
          const isActive = activeIndex !== null && i <= activeIndex;

          return (
            <IoIosStar
              key={i}
              className={`cursor-pointer transition-colors duration-150 ${
                isActive ? "text-yellow-400" : "text-gray-400"
              }`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setSelected(i)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Ratings;
