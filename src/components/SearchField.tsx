import { FormEvent, ReactNode } from "react";
import { I18N } from "../constants/i18n";
import { ClearButton, FilterRow, SearchButton, SearchInput } from "./components";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  onClear: () => void;
  showClearButton: boolean;
  children: ReactNode;
}

export const SearchField = ({
  value,
  onChange,
  onSearch,
  onClear,
  showClearButton,
  children,
}: SearchFieldProps) => {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearch();
  };

  return (
    <form role="search" onSubmit={handleSubmit}>
      <FilterRow>
        <SearchInput
          type="text"
          role="searchbox"
          aria-label={I18N.SEARCH_LABEL}
          placeholder={I18N.SEARCH_PLACEHOLDER}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {children}
        <SearchButton type="submit">{I18N.SEARCH_BUTTON}</SearchButton>
        {showClearButton && (
          <ClearButton type="button" onClick={onClear}>
            {I18N.CLEAR_FILTERS}
          </ClearButton>
        )}
      </FilterRow>
    </form>
  );
};
