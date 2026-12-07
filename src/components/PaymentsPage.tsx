import { I18N } from "../constants/i18n";
import { usePayments } from "../hooks/usePayments";
import { Container, ErrorBox, Spinner, Title } from "./components";
import { PaymentsTable } from "./PaymentsTable";

const PAGE_SIZE = 5;

export const PaymentsPage = () => {
  const { data, error, isPending } = usePayments({ page: 1, pageSize: PAGE_SIZE });

  return (
    <Container>
      <Title>{I18N.PAGE_TITLE}</Title>
      {isPending && <Spinner role="status" aria-label={I18N.LOADING} />}
      {error && <ErrorBox role="alert">{I18N.SOMETHING_WENT_WRONG}</ErrorBox>}
      {data && <PaymentsTable payments={data.payments} />}
    </Container>
  );
};
