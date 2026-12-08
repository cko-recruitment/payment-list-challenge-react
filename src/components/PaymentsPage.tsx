import { useState } from "react";
import { I18N } from "../constants/i18n";
import { usePayments } from "../hooks/usePayments";
import { getErrorMessage } from "../utils/errors";
import { Container, ErrorBox, Spinner, Title } from "./components";
import { CurrencyFilter } from "./CurrencyFilter";
import { PaymentsTable } from "./PaymentsTable";
import { SearchField } from "./SearchField";

const PAGE_SIZE = 5;

export const PaymentsPage = () => {
  const [searchInput, setSearchInput] = useState("");
  const [searchParam, setSearchParam] = useState("");
  const [currency, setCurrency] = useState("");

  const { data, error, isPending } = usePayments({
    search: searchParam || undefined,
    currency: currency || undefined,
    page: 1,
    pageSize: PAGE_SIZE,
  });

  const clearFilters = () => {
    setSearchInput("");
    setSearchParam("");
    setCurrency("");
  };

  const showClearButton = searchParam !== "" || currency !== "";

  return (
    <Container>
      <Title>{I18N.PAGE_TITLE}</Title>
      <SearchField
        value={searchInput}
        onChange={setSearchInput}
        onSearch={() => setSearchParam(searchInput.trim())}
        onClear={clearFilters}
        showClearButton={showClearButton}
      >
        <CurrencyFilter value={currency} onChange={setCurrency} />
      </SearchField>
      {isPending && <Spinner role="status" aria-label={I18N.LOADING} />}
      {error && (
        <ErrorBox role="alert">{getErrorMessage(error.response?.status)}</ErrorBox>
      )}
      {data && <PaymentsTable payments={data.payments} />}
    </Container>
  );
};
