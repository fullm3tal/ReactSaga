import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiClient } from "./client";


export const usePostMutation = () => {

    const endpoint = "/posts";
    const queryClient = useQueryClient();
    const queryKey = ['postss'];
    const { data, error, isSuccess, isError, status, mutate, isPending } = useMutation({
        mutationKey: queryKey,
        mutationFn: () => ApiClient.post<any>(endpoint),
        // set gcTime to 0 if you don't want garbage collection of inactive queries
        gcTime: 0,
    });

    return { mutationData: data, mutationError: error , mutate, isPending };
}