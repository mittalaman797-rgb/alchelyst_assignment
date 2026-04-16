import Icon from "../common/Icon";

const FilterBar = ({ chips, activeChip, setActiveChip, search, setSearch }) => (
  <div className="ac-filterbar">
    {chips.map(chip => (
      <button key={chip.id} onClick={() => setActiveChip(chip.id)}>
        {chip.label}
      </button>
    ))}

    <div>
      <Icon name="search" />
      <input value={search} onChange={e => setSearch(e.target.value)} />
    </div>
  </div>
);

export default FilterBar;