import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { CURRENCIES } from "../constants";
import { I18N } from "../constants/i18n";
import { CurrencyFilter } from "./CurrencyFilter";

test("lists every currency after the default option", () => {
  render(<CurrencyFilter value="" onChange={vi.fn()} />);

  const options = screen.getAllByRole("option").map((option) => option.textContent);
  expect(options).toEqual([I18N.CURRENCIES_OPTION, ...CURRENCIES]);
});

test("shows the selected currency", () => {
  render(<CurrencyFilter value="GBP" onChange={vi.fn()} />);

  const dropdown = screen.getByRole<HTMLSelectElement>("combobox", {
    name: I18N.CURRENCY_FILTER_LABEL,
  });
  expect(dropdown.value).toBe("GBP");
});

test("passes on the currency the user chooses", () => {
  const onChange = vi.fn();
  render(<CurrencyFilter value="" onChange={onChange} />);

  fireEvent.change(screen.getByRole("combobox"), { target: { value: "EUR" } });

  expect(onChange).toHaveBeenCalledWith("EUR");
});
