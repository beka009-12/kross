/* eslint-disable @next/next/no-img-element */
"use client";
import { FC, useMemo, useState } from "react";
import { Box, Typography, Stack, IconButton } from "@mui/material";
import { Heart, Plus, Check } from "lucide-react";
import scss from "./Card.module.scss";
import { useAddToCart, useGetCart } from "../api/cart";
import toast from "react-hot-toast";

interface CardProps {
  id: number;
  title: string;
  price: number;
  imageUrl: string;
}

const Card: FC<CardProps> = ({ id, title, price, imageUrl }) => {
  const { data: cartData } = useGetCart();
  const { mutateAsync: addToCartFn, isPending } = useAddToCart();

  const isAdded = useMemo(() => {
    return cartData?.cartItems?.some(
      (item: CART.addToCartReq) => item.productId === id,
    );
  }, [cartData, id]);

  const [isFavorite, setIsFavorite] = useState(false);

  const handleAddToCart = async () => {
    if (isAdded) return;

    try {
      await addToCartFn({ productId: id });
      toast.success("Добавлено в корзину!");
    } catch (error) {
      console.error(error);
      toast.error("Ошибка при добавлении");
    }
  };

  return (
    <Box className={scss.card}>
      <Box className={scss.favorite}>
        <IconButton
          size="small"
          sx={{ border: "1px solid #f2f2f2", borderRadius: "8px" }}
          onClick={() => setIsFavorite(!isFavorite)}
        >
          <Heart
            size={20}
            color={isFavorite ? "#ff8282" : "#D3D3D3"}
            fill={isFavorite ? "#ff8282" : "none"}
          />
        </IconButton>
      </Box>

      <Box
        sx={{
          textAlign: "center",
          mb: 2,
          height: 130,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={imageUrl}
          alt={title}
          style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
        />
      </Box>

      <Typography variant="body1" className={scss.title}>
        {title}
      </Typography>

      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mt: "auto", pt: 1 }}
      >
        <Box>
          <Typography
            variant="caption"
            sx={{ color: "#BDBDBD", display: "block" }}
          >
            ЦЕНА:
          </Typography>
          <Typography variant="body1" sx={{ fontWeight: 700 }}>
            {price.toLocaleString("ru-RU")} руб.
          </Typography>
        </Box>

        <IconButton
          className={isAdded ? scss.addButtonChecked : scss.addButton}
          disableRipple
          disabled={isPending || isAdded}
          onClick={handleAddToCart}
          sx={{
            background: isAdded
              ? "linear-gradient(180deg, #89F09C 0%, #3CC755 100%) !important"
              : "#fff",
            border: isAdded ? "none" : "1px solid #f2f2f2",
            borderRadius: "8px",
            width: 32,
            height: 32,
            transition: "all 0.3s ease",
          }}
        >
          {isAdded ? (
            <Check size={18} color="white" />
          ) : (
            <Plus size={18} color="#D3D3D3" />
          )}
        </IconButton>
      </Stack>
    </Box>
  );
};

export default Card;
