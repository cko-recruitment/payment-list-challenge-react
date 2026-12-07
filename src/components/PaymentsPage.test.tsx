import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { afterAll, afterEach, beforeAll, expect, test } from "vitest";
import { API_URL } from "../constants";
import { I18N } from "../constants/i18n";
import { server } from "../mocks/node";
import { PaymentsPage } from "./PaymentsPage";

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

const renderPage = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  render(
    <QueryClientProvider client={queryClient}>
      <PaymentsPage />
    </QueryClientProvider>,
  );
};

test("shows a spinner, then the payments", async () => {
  renderPage();

  expect(screen.getByRole("status", { name: I18N.LOADING })).toBeTruthy();
  expect(await screen.findByText("pay_134_1")).toBeTruthy();
  expect(screen.queryByRole("status")).toBeNull();
});

test("shows an error message when the request fails", async () => {
  server.use(http.get(`*${API_URL}`, () => new HttpResponse(null, { status: 500 })));
  renderPage();

  expect((await screen.findByRole("alert")).textContent).toBe(I18N.SOMETHING_WENT_WRONG);
  expect(screen.queryByRole("table")).toBeNull();
});
