import { AxiosRequestConfig } from "axios";
import api from "./interceptor";

/**
 * GET
 */
export const get = async <
  Response,
  Params = Record<string, unknown>
>(
  url: string,
  params?: Params,
  config?: AxiosRequestConfig
): Promise<Response> => {
  const { data } = await api.get<Response>(url, {
    ...config,
    params,
  });

  return data;
};

/**
 * POST
 */
export const post = async <
  Request,
  Response = void
>(
  url: string,
  body: Request,
  config?: AxiosRequestConfig
): Promise<Response> => {
  const { data } = await api.post<Response>(
    url,
    body,
    config
  );

  return data;
};

/**
 * PUT
 */
export const put = async <
  Request,
  Response = void
>(
  url: string,
  body: Request,
  config?: AxiosRequestConfig
): Promise<Response> => {
  const { data } = await api.put<Response>(
    url,
    body,
    config
  );

  return data;
};

/**
 * PATCH
 */
export const patch = async <
  Request,
  Response = void
>(
  url: string,
  body: Request,
  config?: AxiosRequestConfig
): Promise<Response> => {
  const { data } = await api.patch<Response>(
    url,
    body,
    config
  );

  return data;
};

/**
 * DELETE
 */
export const del = async <
  Response = void
>(
  url: string,
  config?: AxiosRequestConfig
): Promise<Response> => {
  const { data } = await api.delete<Response>(
    url,
    config
  );

  return data;
};