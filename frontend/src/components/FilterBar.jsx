const CATEGORIES = ["All", "School", "Work", "Personal", "Health", "Other"];
const PRIORITIES = ["All", "Low", "Medium", "High"];
const SORT_OPTIONS = [
  { value: "-createdAt", label: "Newest First" },
  { value: "createdAt", label: "Oldest First" },
  { value: "dueDate", label: "Due Date" },
  { value: "-priority", label: "Priority (High → Low)" },
  { value: "name", label: "Name (A → Z)" },
];


function FilterBar({
  statusFilter, setStatusFilter,
  category, setCategory,
  priority, setPriority,
  sort, setSort,
}) {
  return (
    <div className="filter-bar">
      <div className="status-tabs">
        {["All", "Active", "Completed"].map((s) => (
          <button
            key={s}
            className={`tab ${statusFilter === s ? "tab-active" : ""}`}
            onClick={() => setStatusFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {CATEGORIES.map((c) => <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>)}
      </select>

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        {PRIORITIES.map((p) => <option key={p} value={p}>{p === "All" ? "All Priorities" : p}</option>)}
      </select>

      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

export default FilterBar;
