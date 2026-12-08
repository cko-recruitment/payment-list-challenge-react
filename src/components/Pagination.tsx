import { I18N } from "../constants/i18n";
import { PaginationButton, PaginationRow } from "./components";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({ page, totalPages, onPageChange }: PaginationProps) => (
  <PaginationRow>
    <PaginationButton
      type="button"
      disabled={page === 1}
      onClick={() => onPageChange(page - 1)}
    >
      {I18N.PREVIOUS_BUTTON}
    </PaginationButton>
    <span aria-live="polite">
      {I18N.PAGE_LABEL} {page}
    </span>
    <PaginationButton
      type="button"
      disabled={page >= totalPages}
      onClick={() => onPageChange(page + 1)}
    >
      {I18N.NEXT_BUTTON}
    </PaginationButton>
  </PaginationRow>
);
