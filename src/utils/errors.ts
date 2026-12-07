import { I18N } from "../constants/i18n";

export const getErrorMessage = (status?: number) => {
  switch (status) {
    case 404:
      return I18N.PAYMENT_NOT_FOUND;
    case 500:
      return I18N.INTERNAL_SERVER_ERROR;
    default:
      return I18N.SOMETHING_WENT_WRONG;
  }
};
