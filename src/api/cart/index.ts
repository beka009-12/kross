import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "..";

const useAddToCart = () => {
  const queryClient = useQueryClient();
  return useMutation<CART.addToCartRes, Error, CART.addToCartReq>({
    mutationFn: async (data: CART.addToCartReq) => {
      const res = await api.post<CART.addToCartRes>("/cart/add-to-cart", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
};

const useGetCart = () => {
  return useQuery<CART.getCartRes, Error>({
    queryKey: ["cart"],
    queryFn: async () => {
      const res = await api.get<CART.getCartRes>("/cart/get-cart");
      return res.data;
    },
  });
};

export { useAddToCart, useGetCart };
