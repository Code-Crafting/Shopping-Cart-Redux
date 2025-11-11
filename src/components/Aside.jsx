import { useState } from "react";
import Button from "../ui/Button";
import CheckBoxInput from "../ui/CheckBoxInput";
import Ratings from "../ui/Ratings";
import { filterMethods } from "../constants/filterMethods";

const Aside = () => {
  const [selected, setSelected] = useState("");

  const handleClear = () => {
    setSelected(""); // Uncheck all radios
  };

  return (
    <div className="h-screen pt-24 space-y-5 w-1/4">
      <h2 className="text-xl font-medium">Filter Products</h2>
      <div className="space-y-2">
        {filterMethods.map((method) => (
          <CheckBoxInput
            key={method.id}
            title={method.title}
            selected={selected}
            onChange={setSelected}
          />
        ))}
      </div>
      <Ratings />
      <Button text="Clear Filters" width="w-full" onClick={handleClear} />
    </div>
  );
};

export default Aside;
