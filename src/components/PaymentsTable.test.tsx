import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { I18N } from "../constants/i18n";
import { Payment } from "../types/payment";
import { PaymentsTable } from "./PaymentsTable";

const payment: Payment = {
  id: "pay_1",
  amount: 150.5,
  status: "completed",
  date: "2026-11-05T09:10:05",
  description: "Test payment",
  customerAddress: "1 Test Street",
  customerName: "Alice Green",
  currency: "GBP",
};

const getCellTexts = () =>
  screen.getAllByRole("cell").map((cell) => cell.textContent);

test("shows a payment's details in the right order", () => {
  render(<PaymentsTable payments={[payment]} />);

  expect(getCellTexts()).toEqual([
    "pay_1",
    "05/11/2026, 09:10:05",
    "150.50",
    "Alice Green",
    "GBP",
    "completed",
  ]);
});

test("shows a dash when the customer or currency is missing", () => {
  render(
    <PaymentsTable
      payments={[{ ...payment, customerName: undefined, currency: undefined }]}
    />,
  );

  expect(getCellTexts()[3]).toBe(I18N.EMPTY_CUSTOMER);
  expect(getCellTexts()[4]).toBe(I18N.EMPTY_CURRENCY);
});

test("keeps the headings and shows a message when there are no payments", () => {
  render(<PaymentsTable payments={[]} />);

  expect(getCellTexts()).toEqual([I18N.NO_PAYMENTS_FOUND]);
  expect(screen.getAllByRole("columnheader")).toHaveLength(6);
});
