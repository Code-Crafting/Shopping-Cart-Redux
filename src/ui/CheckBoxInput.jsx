const CheckBoxInput = ({ title, selected, onChange }) => {
  return (
    <label className="flex gap-2 cursor-pointer text-lg">
      <input
        type="radio"
        name="filter"
        value={title}
        checked={selected === title}
        onChange={() => onChange(title)}
      />
      {title}
    </label>
  );
};

export default CheckBoxInput;
