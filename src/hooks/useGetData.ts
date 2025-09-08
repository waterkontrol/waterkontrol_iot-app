import { useQuery, QueryKey } from "@tanstack/react-query";
import { api } from "@/src/api/axios.config";

const getData = async <T>(url: string): Promise<T> => {
  const { data } = await api.get<T>(url);
  return data;
};

export const useGetData = <T>(
  url: string,
  queryKey: QueryKey,
  cache: number = 60 * 24
) => {
  const staleTime = cache * 1000 * 60;
  return useQuery<T, Error>({
    queryKey,
    queryFn: () => getData<T>(url),
    staleTime,
    select: (data: T) => data as T,
  });
};
