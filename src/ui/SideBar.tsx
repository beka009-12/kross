/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @next/next/no-img-element */
"use client";
import { FC, useMemo } from "react";
import { useGetCart } from "@/src/api/cart";
import scss from "./SideBar.module.scss";
import {
  Box,
  Typography,
  Stack,
  Drawer,
  IconButton,
  Button,
} from "@mui/material";
import { X, ArrowRight } from "lucide-react";

interface SideBarProps {
  open: boolean;
  onClose: () => void;
}

const SideBar: FC<SideBarProps> = ({ open, onClose }) => {
  const { data } = useGetCart();
  const cartItems = data?.cartItems || [];

  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.totalPrice, 0),
    [cartItems],
  );

  const tax = Math.round(totalPrice * 0.05);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box
        sx={{
          width: { xs: "100vw", sm: 385 },
          height: "100%",
          display: "flex",
          flexDirection: "column",
          p: 4,
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 4 }}>
          Корзина
        </Typography>

        <Stack spacing={2} sx={{ flexGrow: 1, overflowY: "auto", mb: 4 }}>
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <Box
                key={item.id}
                sx={{
                  border: "1px solid #f3f3f3",
                  borderRadius: "20px",
                  p: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.3,
                }}
              >
                <img
                  src={item.product.image}
                  alt={item.product.title}
                  style={{ width: 70, height: 70, objectFit: "contain" }}
                />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography
                    className={scss.title}
                    variant="body2"
                    sx={{ fontWeight: 400, lineHeight: 1.2 }}
                  >
                    {item.product.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ fontWeight: 600, mt: 0.3, fontSize: 14 }}
                  >
                    {item.totalPrice.toLocaleString()} руб.
                  </Typography>
                </Box>
                <IconButton
                  size="small"
                  sx={{
                    border: "1px solid #f2f2f2",
                    borderRadius: "8px",
                    "&:hover": { borderColor: "#ff4d4d" },
                  }}
                >
                  <X size={16} color="#D3D3D3" />
                </IconButton>
              </Box>
            ))
          ) : (
            <Stack
              alignItems="center"
              justifyContent="center"
              sx={{ height: "100%" }}
            >
              <Typography color="text.secondary">Корзина пуста</Typography>
            </Stack>
          )}
        </Stack>

        {cartItems.length > 0 && (
          <Box>
            <Stack spacing={2} sx={{ mb: 3 }}>
              <Stack direction="row" alignItems="flex-end" spacing={1}>
                <Typography sx={{ fontSize: "16px" }}>Итого:</Typography>
                <Box
                  sx={{
                    flexGrow: 1,
                    borderBottom: "1px dashed #dfdfdf",
                    mb: "5px",
                  }}
                />
                <Typography sx={{ fontWeight: 700, fontSize: "16px" }}>
                  {totalPrice.toLocaleString()} руб.
                </Typography>
              </Stack>

              <Stack direction="row" alignItems="flex-end" spacing={1}>
                <Typography sx={{ fontSize: "16px" }}>Налог 5%:</Typography>
                <Box
                  sx={{
                    flexGrow: 1,
                    borderBottom: "1px dashed #dfdfdf",
                    mb: "5px",
                  }}
                />
                <Typography sx={{ fontWeight: 700, fontSize: "16px" }}>
                  {tax.toLocaleString()} руб.
                </Typography>
              </Stack>
            </Stack>

            <Button
              fullWidth
              variant="contained"
              endIcon={<ArrowRight color="#fff" />}
              sx={{
                bgcolor: "#9DD458",
                color: "#fff",
                py: 1.5,
                borderRadius: "18px",
                fontWeight: 600,
                textTransform: "none",
                fontSize: "14px",
                boxShadow: "none",
                "&:hover": { bgcolor: "#89bb4d", boxShadow: "none" },
              }}
            >
              Оформить заказ
            </Button>
          </Box>
        )}
      </Box>
    </Drawer>
  );
};

export default SideBar;
