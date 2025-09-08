import {
  useMutation,
  UseMutationOptions,
  useQueryClient,
} from "@tanstack/react-query";
import { api } from "../api/axios.config";
import { ErrorApiResponse } from "../types/api";

interface PatchResponse {
  message: string;
  data?: unknown;
}

interface PatchParams<T> {
  url: string;
  id: number | string;
  data: Partial<T>;
}

const patchData = async <T>({
  url,
  id,
  data,
}: PatchParams<T>): Promise<PatchResponse> => {
  const response = await api.patch<PatchResponse>(`${url}/${id}`, data);
  return response.data;
};

/**
 * Hook genérico para actualizar datos en la API mediante PATCH
 * @param url URL base del endpoint (sin el ID)
 * @param options Opciones adicionales para la mutación
 */
export const usePatchData = <T>(
  url: string,
  options?: Omit<
    UseMutationOptions<
      PatchResponse,
      ErrorApiResponse,
      PatchParams<T>,
      unknown
    >,
    "mutationFn"
  >
) => {
  const queryClient = useQueryClient();
  return useMutation<PatchResponse, ErrorApiResponse, PatchParams<T>>({
    mutationFn: (params) => patchData(params),
    onSuccess: (data, variables) => {
      // Invalidate related queries after successful patch
      queryClient.invalidateQueries({ queryKey: [url] });

      // Call the original onSuccess if provided
      if (options?.onSuccess) {
        options.onSuccess(data, variables, undefined);
      }
    },
    ...options,
  });
};
