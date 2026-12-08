import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { I18N } from "../constants/i18n";
import { Pagination } from "./Pagination";

const getButton = (name: string) => screen.getByRole<HTMLButtonElement>("button", { name });

test("goes back or forward one page", () => {
  const onPageChange = vi.fn();
  render(<Pagination page={2} totalPages={3} onPageChange={onPageChange} />);
  expect(screen.getByText("Page 2")).toBeTruthy();

  fireEvent.click(getButton(I18N.PREVIOUS_BUTTON));
  expect(onPageChange).toHaveBeenLastCalledWith(1);

  fireEvent.click(getButton(I18N.NEXT_BUTTON));
  expect(onPageChange).toHaveBeenLastCalledWith(3);
});

test.each([
  { page: 2, totalPages: 16, label: "Page 2 / 16" },
  { page: 1, totalPages: 1, label: "Page 1 / 1" },
])("shows '$label' when there are $totalPages pages", ({ page, totalPages, label }) => {
  render(<Pagination page={page} totalPages={totalPages} onPageChange={vi.fn()} />);

  expect(screen.getByText(`Page ${page}`).parentElement?.textContent).toBe(label);
});

test.each([
  { where: "the first page", page: 1, totalPages: 3, previous: true, next: false },
  { where: "a middle page", page: 2, totalPages: 3, previous: false, next: false },
  { where: "the last page", page: 3, totalPages: 3, previous: false, next: true },
  { where: "the only page", page: 1, totalPages: 1, previous: true, next: true },
  { where: "an empty list", page: 1, totalPages: 0, previous: true, next: true },
])("disables the right buttons on $where", ({ page, totalPages, previous, next }) => {
  render(<Pagination page={page} totalPages={totalPages} onPageChange={vi.fn()} />);

  expect(getButton(I18N.PREVIOUS_BUTTON).disabled).toBe(previous);
  expect(getButton(I18N.NEXT_BUTTON).disabled).toBe(next);
});
