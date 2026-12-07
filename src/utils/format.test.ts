import { expect, test } from "vitest";
import { formatAmount, formatDate } from "./format";

test("shows amounts with 2 decimal places", () => {
  expect(formatAmount(250)).toBe("250.00");
  expect(formatAmount(150.5)).toBe("150.50");
});

test("shows dates as day/month/year, then the time", () => {
  expect(formatDate("2026-11-05T09:10:05")).toBe("05/11/2026, 09:10:05");
});
