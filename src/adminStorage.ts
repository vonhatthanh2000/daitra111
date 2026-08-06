import type { AdminOrder, Product, UserQuestion } from "./types";
import { products as defaultProducts } from "./data/products";

const PRODUCTS_KEY = "dai-tin-admin-products";
const ORDERS_KEY = "dai-tin-admin-orders";
const QUESTIONS_KEY = "dai-tin-admin-questions";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(key, JSON.stringify(value));
  }
}

export function getStoredProducts() {
  return read<Product[]>(PRODUCTS_KEY, defaultProducts);
}

export function saveStoredProducts(value: Product[]) {
  write(PRODUCTS_KEY, value);
}

export function getStoredOrders() {
  return read<AdminOrder[]>(ORDERS_KEY, []);
}

export function saveStoredOrders(value: AdminOrder[]) {
  write(ORDERS_KEY, value);
}

export function getStoredQuestions() {
  return read<UserQuestion[]>(QUESTIONS_KEY, []);
}

export function saveStoredQuestions(value: UserQuestion[]) {
  write(QUESTIONS_KEY, value);
}

export function addStoredQuestion(question: UserQuestion) {
  saveStoredQuestions([question, ...getStoredQuestions()]);
}
