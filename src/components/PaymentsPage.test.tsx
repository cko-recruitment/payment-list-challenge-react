import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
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

test.each([
  { status: 404, message: I18N.PAYMENT_NOT_FOUND },
  { status: 500, message: I18N.INTERNAL_SERVER_ERROR },
  { status: 401, message: I18N.SOMETHING_WENT_WRONG },
])("shows '$message' for a $status error", async ({ status, message }) => {
  server.use(http.get(`*${API_URL}`, () => new HttpResponse(null, { status })));
  renderPage();

  expect((await screen.findByRole("alert")).textContent).toBe(message);
  expect(screen.queryByRole("table")).toBeNull();
});

test("shows a general error when there is no response", async () => {
  server.use(http.get(`*${API_URL}`, () => HttpResponse.error()));
  renderPage();

  expect((await screen.findByRole("alert")).textContent).toBe(I18N.SOMETHING_WENT_WRONG);
});

test("only searches when the form is submitted, and ignores extra spaces", async () => {
  renderPage();
  await screen.findByText("pay_134_2");

  fireEvent.change(screen.getByRole("searchbox"), { target: { value: " pay_134_1 " } });
  expect(screen.queryByText("pay_134_2")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: I18N.SEARCH_BUTTON }));
  await waitFor(() => expect(screen.getAllByRole("row")).toHaveLength(2));
  expect(screen.getByText("pay_134_1")).toBeTruthy();
});

test("only sends the search parameter when there is a search", async () => {
  const requests: string[] = [];
  server.use(
    http.get(`*${API_URL}`, ({ request }) => {
      requests.push(new URL(request.url).search);
      return HttpResponse.json({ payments: [], total: 0, page: 1, pageSize: 5 });
    }),
  );
  renderPage();
  await waitFor(() => expect(requests).toEqual(["?page=1&pageSize=5"]));

  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "pay_134_1" } });
  fireEvent.click(screen.getByRole("button", { name: I18N.SEARCH_BUTTON }));
  await waitFor(() => expect(requests[1]).toBe("?search=pay_134_1&page=1&pageSize=5"));
});

test("shows Clear Filters after a search, and resets everything when clicked", async () => {
  renderPage();
  await screen.findByText("pay_134_2");
  expect(screen.queryByRole("button", { name: I18N.CLEAR_FILTERS })).toBeNull();

  const searchBox = screen.getByRole<HTMLInputElement>("searchbox");
  fireEvent.change(searchBox, { target: { value: "pay_134_1" } });
  fireEvent.click(screen.getByRole("button", { name: I18N.SEARCH_BUTTON }));
  await waitFor(() => expect(screen.getAllByRole("row")).toHaveLength(2));

  fireEvent.click(screen.getByRole("button", { name: I18N.CLEAR_FILTERS }));
  expect(searchBox.value).toBe("");
  expect(await screen.findByText("pay_134_2")).toBeTruthy();
  expect(screen.queryByRole("button", { name: I18N.CLEAR_FILTERS })).toBeNull();
});

test("filters by currency straight away, and Clear Filters resets it", async () => {
  renderPage();
  await screen.findByText("pay_134_1");

  const currencyFilter = screen.getByRole<HTMLSelectElement>("combobox");
  fireEvent.change(currencyFilter, { target: { value: "CZK" } });
  await waitFor(() => expect(screen.getAllByRole("row")).toHaveLength(2));
  expect(screen.getByRole("cell", { name: "CZK" })).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: I18N.CLEAR_FILTERS }));
  expect(currencyFilter.value).toBe("");
  expect(await screen.findByText("pay_134_1")).toBeTruthy();
});

test("filters by payment ID and currency together", async () => {
  renderPage();

  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "pay_205" } });
  fireEvent.click(screen.getByRole("button", { name: I18N.SEARCH_BUTTON }));
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "EUR" } });

  await waitFor(() => expect(screen.getAllByRole("row")).toHaveLength(3));
  expect(screen.getByText("pay_205_2")).toBeTruthy();
  expect(screen.getByText("pay_205_13")).toBeTruthy();
});

const getNextButton = () =>
  screen.getByRole<HTMLButtonElement>("button", { name: I18N.NEXT_BUTTON });
const getPreviousButton = () =>
  screen.getByRole<HTMLButtonElement>("button", { name: I18N.PREVIOUS_BUTTON });

test("goes to the next page and back again", async () => {
  renderPage();
  await screen.findByText("pay_134_1");

  fireEvent.click(getNextButton());
  expect(await screen.findByText("pay_456_1")).toBeTruthy();
  expect(screen.getByText("Page 2")).toBeTruthy();
  expect(getPreviousButton().disabled).toBe(false);

  fireEvent.click(getPreviousButton());
  expect(await screen.findByText("pay_134_1")).toBeTruthy();
  expect(getPreviousButton().disabled).toBe(true);
});

test("disables Next on the last page", async () => {
  renderPage();
  await screen.findByText("pay_134_1");

  fireEvent.change(screen.getByRole("combobox"), { target: { value: "GBP" } });
  await waitFor(() => expect(screen.getAllByRole("cell", { name: "GBP" })).toHaveLength(5));

  fireEvent.click(getNextButton());
  expect(getNextButton().disabled).toBe(false);
  fireEvent.click(getNextButton());
  expect(screen.getByText("Page 3")).toBeTruthy();
  expect(getNextButton().disabled).toBe(true);
});

test("goes back to page 1 when a filter changes", async () => {
  renderPage();
  await screen.findByText("pay_134_1");

  fireEvent.click(getNextButton());
  await screen.findByText("Page 2");
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "CZK" } });

  expect(await screen.findByText("Page 1")).toBeTruthy();
  expect(await screen.findByRole("cell", { name: "CZK" })).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: I18N.CLEAR_FILTERS }));
  await screen.findByText("pay_134_1");
  fireEvent.click(getNextButton());
  await screen.findByText("Page 2");
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "pay_134_1" } });
  fireEvent.click(screen.getByRole("button", { name: I18N.SEARCH_BUTTON }));

  expect(screen.getByText("Page 1")).toBeTruthy();
});

test("keeps the table on screen with a spinner while the next page loads", async () => {
  renderPage();
  await screen.findByText("pay_134_1");

  fireEvent.click(getNextButton());
  expect(screen.getByRole("status", { name: I18N.LOADING })).toBeTruthy();
  expect(screen.getByText("pay_134_1")).toBeTruthy();

  await screen.findByText("pay_456_1");
  expect(screen.queryByRole("status")).toBeNull();
});
