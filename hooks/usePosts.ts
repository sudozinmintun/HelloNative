import { useQuery } from '@tanstack/react-query';
import { fetchPostById, getPosts } from '../api/posts';

export const usePosts = () => {
    return useQuery({
        queryKey: ['posts'],
        queryFn: getPosts,
        staleTime: 1000 * 60 * 5,
    });
};

export const usePost = (id: string | string[]) => {
    return useQuery({
        queryKey: ['post', id],
        queryFn: () => fetchPostById(id),
        enabled: !!id,
    });
};