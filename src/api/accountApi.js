import api from "./axios";

/*
 * Billing Date
 */

export const getBillingDate = async () => {
  const response = await api.get("/accounts/billing-date");
  return response.data;
};

export const updateBillingDate = async (payload) => {
  const response = await api.put(
    "/accounts/billing-date",
    payload
  );
  return response.data;
};

/*
 * Monthly Share Amount
 */

export const getMonthlyShareAmount = async () => {
  const response = await api.get(
    "/accounts/monthly-share-amount"
  );
  return response.data;
};

export const updateMonthlyShareAmount = async (payload) => {
  const response = await api.put(
    "/accounts/monthly-share-amount",
    payload
  );
  return response.data;
};

/*
 * Monthly Share Collection
 */

export const getMonthlyShareCollection = async () => {
  const response = await api.get(
    "/accounts/monthly-share"
  );
  return response.data;
};

/*
 * Receive Payment
 */

export const updateMonthlyShare = async (
  id,
  payload
) => {
  const response = await api.put(
    `/accounts/monthly-share/${id}`,
    payload
  );
  return response.data;
};