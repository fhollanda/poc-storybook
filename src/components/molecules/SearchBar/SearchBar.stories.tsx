import { SearchBar } from './SearchBar';

export default {
  title: 'Molecules/SearchBar',
  component: SearchBar,
};

export const Default = () => <SearchBar onSearch={() => alert('search')} />;
