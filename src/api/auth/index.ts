import { useMutation } from "@tanstack/react-query"
import { api } from ".."

const useSighUp = () => {
    return useMutation<AUTH.signupRes, Error, AUTH.signupReq>({
        mutationFn: async (data: AUTH.signupReq) => {
            const res = await api.post<AUTH.signupRes>("/auth/signup", data);
            return res.data; 
        }
    });
}

const useSignIn = () => {
    return useMutation<AUTH.signinRes, Error, AUTH.signinReq>({
        mutationFn: async (data: AUTH.signinReq) => {
            const res = await api.post<AUTH.signinRes>("/auth/signin", data);
            return res.data; 
        }
    });
}

export {useSighUp, useSignIn}