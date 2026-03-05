import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "..";

const useCreateProduct = () => {
  return useMutation<ADMIN.createProductRes, Error, ADMIN.createProductReq>({
    mutationFn: async (data: ADMIN.createProductReq) => {
      const res = await api.post<ADMIN.createProductRes>(
        "/product/create-product",
        data,
      );
      return res.data;
    },
  });
};

const useGetProduct = () => {
  return useQuery<ADMIN.getProductRes, Error>({
    queryKey: ["product"],
    queryFn: async () => {
      const res = await api.get<ADMIN.getProductRes>("/product/get-products");
      return res.data;
    },
  });
};

export { useCreateProduct, useGetProduct };
