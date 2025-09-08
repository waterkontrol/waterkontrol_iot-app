import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { api } from "@/src/api/axios.config";

interface DestroyResponse {
  message: string;
  data?: unknown;
}

const destroyData = async (
  url: string,
  id: string | number
): Promise<DestroyResponse> => {
  const response = await api.delete<DestroyResponse>(`${url}/${id}`);
  return response.data;
};

/**
 * Hook genérico para eliminar recursos de la API
 * @param url URL base del endpoint (sin el ID)
 * @param options Opciones adicionales para la mutación
 */
export const useDestroy = (
  url: string,
  options?: Omit<
    UseMutationOptions<
      DestroyResponse,
      Error,
      string | number | undefined,
      unknown
    >,
    "mutationFn"
  >
) => {
  return useMutation<DestroyResponse, Error, string | number | undefined>({
    mutationFn: (id) => {
      if (!id) throw new Error('ID is required');
      return destroyData(url, id);
    },
    ...options,
  });
};
