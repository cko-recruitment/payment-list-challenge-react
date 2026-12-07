import { FormEvent } from "react";
import { I18N } from "../constants/i18n";
import { FilterRow, SearchButton, SearchInput } from "./components";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
}

export const SearchField = ({ value, onChange, onSearch }: SearchFieldProps) => {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearch();
  };

  return (
    <form role="search" onSubmit={handleSubmit}>
      <FilterRow>
        <SearchInput
          type="search"
          aria-label={I18N.SEARCH_LABEL}
          placeholder={I18N.SEARCH_PLACEHOLDER}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <SearchButton type="submit">{I18N.SEARCH_BUTTON}</SearchButton>
      </FilterRow>
    </form>
  );
};
