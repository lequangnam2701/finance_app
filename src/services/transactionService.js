const BASE_URL = "http://localhost:8080/api";

const getHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

export const getCategories = async () => {
  const res = await fetch(`${BASE_URL}/categories`, {
    headers: getHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch categories");
  }

  return res.json();
};

export const createTransaction = async (transaction) => {
  const res = await fetch(`${BASE_URL}/transactions`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(transaction),
  });

  if (!res.ok) {
    throw new Error("Failed to create transaction");
  }

  return res.json();
};

export const getTransactions = async (page = 0, size = 5) => {
  const res = await fetch(
    `${BASE_URL}/transactions?page=${page}&size=${size}`,
    {
      method: "GET",
      headers: getHeaders(),
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch transactions");
  }

  return res.json(); 
};

export const filterByMonth = async (month, year) => {
  const res = await fetch(
    `${BASE_URL}/transactions/month?month=${month}&year=${year}`,
    {
      headers: getHeaders(),
    }
  );
  return res.json();
};

export const filterByDateRange = async (start, end) => {
  const res = await fetch(
    `${BASE_URL}/transactions/filter?start=${start}&end=${end}`,
    {
      headers: getHeaders(),
    }
  );
  return res.json();
};

export const deleteTransaction = async (id) => {
  const res = await fetch(`${BASE_URL}/transactions/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
  });

  if (!res.ok) {
    throw new Error("Delete failed");
  }
};

export const updateTransaction = async (id, transaction) => {
  const res = await fetch(`${BASE_URL}/transactions/${id}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(transaction),
  });

  if (!res.ok) {
    throw new Error("Update failed");
  }

  return res.json();
};