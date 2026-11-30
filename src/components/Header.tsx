type Props = { onSearch: (term: string) => void };

export default function Header({ onSearch }: Props) {
  return (
    <header>
      <div className="field">
        <input
          type="search"
          placeholder="Enter search"
          aria-label="Search by country, city or code"
          onChange={(event) => onSearch(event.target.value)}
        />
        <span className="material-symbols-outlined" aria-hidden="true">
          search
        </span>
      </div>
    </header>
  );
}
