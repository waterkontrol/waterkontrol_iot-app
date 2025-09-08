// /borrar/borr
// import { useMutation, useQueryClient } from 'react-query';
// import api from '../../api/axios';
// import useUserStore from '../../store/useUser.store';

import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { api } from "../api/axios.config";

interface DestroyResponse {
  message: string;
}

const deleteRegister = async <T>(
  url: string,
  id: number | string,
): Promise<DestroyResponse> => {
  const response = await api.delete<DestroyResponse>(`${url}/${id}`);
  return response.data;
};

/**
 * Hook genérico para eliminar recursos de la API
 * @param url URL base del endpoint (sin el ID)
 * @param options Opciones adicionales para la mutación
 */
export const useDestroyRegister = (
  url: string,
  options?: Omit<
    UseMutationOptions<DestroyResponse, Error, string, unknown>,
    "mutationFn"
  >
) => {
  return useMutation<DestroyResponse, Error, string>({
    mutationFn: (id) => deleteRegister(url, id),
    ...options,
  });
};
