import api from "./axios";

export const getPendingExpenses = async () => {
  const response = await api.get("/expenses/pending");
  return response.data;
};

export const approveExpense = async (id) => {
  const response = await api.put(`/expenses/${id}/approve`);
  return response.data;
};

export const rejectExpense = async (id) => {
  const response = await api.put(`/expenses/${id}/reject`);
  return response.data;
};