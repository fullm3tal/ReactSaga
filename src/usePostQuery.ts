import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiClient } from "./client";


export const usePostQuery = () => {

    const endpoint = "/todos/1";
    const queryClient = useQueryClient();
    const queryKey = ['post'];
    const { data, error, isLoading, refetch: baseRefetch, isSuccess, isFetching, isError, status, } = useQuery({
        queryKey,
        queryFn: () => ApiClient.get<any>(endpoint),
        // set gcTime to 0 if you don't want garbage collection of inactive queries
        gcTime: 0,
        // optional: staleTime 0 ensures data is considered stale immediately
        staleTime: 0,
        placeholderData: null,
        initialData: null,
    });
    

    /**
     * Always fetch fresh data by invalidating the query cache first,
     * then triggering a network refetch. Returns the refetch promise.
     */
    const refetch = async () => {
        // mark query as invalid so React Query will fetch from network
        queryClient.setQueryData(queryKey, null);
        // rawRefetch will perform a network request because staleTime is 0 and we invalidated
        return baseRefetch();
    };
    return { data: isSuccess ? data : null, error: isError ? error : null, refetch, isSuccess, isFetching, baseRefetch };
}