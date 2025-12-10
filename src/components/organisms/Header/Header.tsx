import { SearchBar } from '../../molecules/SearchBar';

export function Header() {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <h1 className="text-2xl font-semibold">Storybook</h1>
        <div className="w-80">
          <SearchBar onSearch={() => {}} />
        </div>
      </div>
    </header>
  );
}

export default Header;
