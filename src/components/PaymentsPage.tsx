import { useState } from "react";
import { I18N } from "../constants/i18n";
import { usePayments } from "../hooks/usePayments";
import { getErrorMessage } from "../utils/errors";
import { Container, ErrorBox, Spinner, TableWrapper, Title } from "./components";
import { CurrencyFilter } from "./CurrencyFilter";
import { Pagination } from "./Pagination";
import { PaymentsTable } from "./PaymentsTable";
import { SearchField } from "./SearchField";

const PAGE_SIZE = 5;

export const PaymentsPage = () => {
  const [searchInput, setSearchInput] = useState("");
  const [searchParam, setSearchParam] = useState("");
  const [currency, setCurrency] = useState("");
  const [page, setPage] = useState(1);

  const { data, error, isPending, isPlaceholderData } = usePayments({
    search: searchParam || undefined,
    currency: currency || undefined,
    page,
    pageSize: PAGE_SIZE,
  });

  const applySearch = () => {
    setSearchParam(searchInput.trim());
    setPage(1);
  };

  const changeCurrency = (newCurrency: string) => {
    setCurrency(newCurrency);
    setPage(1);
  };

  const clearFilters = () => {
    setSearchInput("");
    setSearchParam("");
    setCurrency("");
    setPage(1);
  };

  const showClearButton = searchParam !== "" || currency !== "";

  return (
    <Container>
      <Title>{I18N.PAGE_TITLE}</Title>
      <SearchField
        value={searchInput}
        onChange={setSearchInput}
        onSearch={applySearch}
        onClear={clearFilters}
        showClearButton={showClearButton}
      >
        <CurrencyFilter value={currency} onChange={changeCurrency} />
      </SearchField>
      {isPending && <Spinner role="status" aria-label={I18N.LOADING} />}
      {error && (
        <ErrorBox role="alert">{getErrorMessage(error.response?.status)}</ErrorBox>
      )}
      {data && (
        <TableWrapper className="relative">
          {isPlaceholderData && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/60">
              <Spinner role="status" aria-label={I18N.LOADING} />
            </div>
          )}
          <div className="min-h-[323px]">
            <PaymentsTable payments={data.payments} />
          </div>
          <Pagination
            page={page}
            totalPages={Math.ceil(data.total / PAGE_SIZE)}
            onPageChange={setPage}
          />
        </TableWrapper>
      )}
    </Container>
  );
};
