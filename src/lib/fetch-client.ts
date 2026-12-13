"use client";

import { API_BASE_URL } from "@/utils/constants";

interface FetchClientOptions {
  path: string;
  method: "POST" | "GET" | "PUT" | "DELETE";
  body?: any; // TODO: make it more specific
  options?: Omit<RequestInit, "method" | "body">;
}

interface FetchResponse<T> {
  status: "error" | "success";
  data: T | null;
  message?: string;
}

export async function fetchClient<T>({ path, method, body, options = {} }: FetchClientOptions): Promise<FetchResponse<T>> {
  const requestInit: RequestInit = {
    ...options,
    method,
    headers: {
      Accept: "application/json",
    },
  };

  if (body !== undefined && method !== "GET" && method !== "DELETE") {
    if (typeof body === "object" && !(body instanceof FormData)) {
      requestInit.headers = {
        ...requestInit.headers,
        "Content-Type": "application/json",
      };
      requestInit.body = JSON.stringify(body);
    } else {
      requestInit.body = body;
    }
  }

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, requestInit);
    const parsedData = await response.json();

    if (!response.ok) {
      return {
        status: "error",
        data: null,
        message:
          (parsedData as { message: string }).message ?? response.statusText,
      };
    }

    return {
      status: "success",
      data: parsedData as T,
    };
  } catch (error) {
    console.error("Error fetching data:", error);
    return {
      status: "error",
      data: null,
      message:
        error instanceof Error
          ? error.message
          : "An unknown network error occurred",
    };
  }
}
