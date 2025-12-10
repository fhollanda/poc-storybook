import { Input } from '../../atoms/Input';
import { Button } from '../../atoms/Button';

export type SearchBarProps = {
  onSearch?: () => void;
};

export function SearchBar({ onSearch }: SearchBarProps) {
  return (
    <div className="flex gap-3 items-center">
      <div className="flex-1">
        <Input placeholder="Buscar..." />
      </div>
      <div>
        <Button onClick={onSearch}>Buscar</Button>
      </div>
    </div>
  );
}

export default SearchBar;
