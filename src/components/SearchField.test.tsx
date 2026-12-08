import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { I18N } from "../constants/i18n";
import { SearchField } from "./SearchField";

const renderSearchField = (showClearButton = false) => {
  const onChange = vi.fn();
  const onSearch = vi.fn();
  const onClear = vi.fn();

  render(
    <SearchField
      value="pay_1"
      onChange={onChange}
      onSearch={onSearch}
      onClear={onClear}
      showClearButton={showClearButton}
    >
      <p>Extra filter</p>
    </SearchField>,
  );

  return { onChange, onSearch, onClear };
};

test("shows the search text", () => {
  renderSearchField();

  const searchBox = screen.getByRole<HTMLInputElement>("searchbox", {
    name: I18N.SEARCH_LABEL,
  });
  expect(searchBox.value).toBe("pay_1");
});

test("passes on what the user types, without searching", () => {
  const { onChange, onSearch } = renderSearchField();

  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "pay_2" } });

  expect(onChange).toHaveBeenCalledWith("pay_2");
  expect(onSearch).not.toHaveBeenCalled();
});

test("searches when the Search button is clicked", () => {
  const { onSearch } = renderSearchField();

  fireEvent.click(screen.getByRole("button", { name: I18N.SEARCH_BUTTON }));

  expect(onSearch).toHaveBeenCalledTimes(1);
});

test("hides Clear Filters when there is nothing to clear", () => {
  renderSearchField(false);

  expect(screen.queryByRole("button", { name: I18N.CLEAR_FILTERS })).toBeNull();
});

test("clears without searching when Clear Filters is clicked", () => {
  const { onClear, onSearch } = renderSearchField(true);

  fireEvent.click(screen.getByRole("button", { name: I18N.CLEAR_FILTERS }));

  expect(onClear).toHaveBeenCalledTimes(1);
  expect(onSearch).not.toHaveBeenCalled();
});
