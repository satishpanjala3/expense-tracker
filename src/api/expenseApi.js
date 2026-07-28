import api from "./axios";

export const getExpenses = async () => {
  const response = await api.get("/expenses");
  return response.data;
};

export const getExpense = async (id) => {
  const response = await api.get(`/expenses/${id}`);
  return response.data;
};

export const getItemNames = async () => {
  const response = await api.get("/expenses/item-names");
  return response.data;
};

export const addExpense = async (expense) => {
  const response = await api.post("/expenses", expense);
  return response.data;
};

export const updateExpense = async (id, expense) => {
  const response = await api.put(`/expenses/${id}`, expense);
  return response.data;
};

export const deleteExpense = async (id) => {
  const response = await api.delete(`/expenses/${id}`);
  return response.data;
};

export const getUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};