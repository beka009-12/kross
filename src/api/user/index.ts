import { useQuery } from "@tanstack/react-query";
import { api } from "..";

const useGetMe = () => {
  return useQuery<USER.getMeRes, USER.getMeReq>({
    queryKey: ["me"],
    queryFn: async () => {
      const res = await api.get("/user/me");
      return res.data;
    },
  });
};

export { useGetMe };
