interface Props {
  label: string;
  active: boolean;
  onClick: () => void;
}

const FilterToggleButton = ({ label, active, onClick }: Props) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
        active
          ? 'bg-blue-600 text-white shadow'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      {label}
    </button>
  );
};

export default FilterToggleButton;
