"use client";
import { FC, useState } from "react";
import Image from "next/image";
import { Box, Typography, Stack } from "@mui/material";
import { ShoppingCart, Heart, CircleUserRound } from "lucide-react";
import logo from "../../../../public/logo.png";
import scss from "./Header.module.scss";
import { useGetMe } from "@/src/api/user";
import { useRouter } from "next/navigation";
import UserProfileModal from "@/src/ui/UserProfileModal";
import { useGetCart } from "@/src/api/cart";
import SideBar from "@/src/ui/SideBar";

const Header: FC = () => {
  const [open, setOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const router = useRouter();

  const { data: user } = useGetMe();

  const { data: cartData } = useGetCart();
  const totalPrice =
    cartData?.cartItems.reduce((sum, item) => sum + item.totalPrice, 0) || 0;

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Box component="header" className={scss.header}>
      <div className="container">
        <Box className={scss.wrapper}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
              sx={{ cursor: "pointer" }}
              onClick={() => router.push("/product")}
            >
              <Image src={logo} alt="logo" width={50} height={50} />
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    textTransform: "uppercase",
                    fontSize: "20px",
                  }}
                >
                  KROSS STORE
                </Typography>
                <Typography variant="body2" sx={{ color: "#9D9D9D" }}>
                  Магазин лучших кроссовок
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={4} alignItems="center">
              <Stack
                direction="row"
                spacing={1}
                className={scss.navItem}
                onClick={() => setIsCartOpen(true)} // Открываем корзину
                sx={{ cursor: "pointer" }}
              >
                <ShoppingCart size={20} color="#9B9B9B" />
                <Typography
                  variant="subtitle2"
                  sx={{ color: "#5C5C5C", fontWeight: 600 }}
                >
                  {totalPrice.toLocaleString()} руб.
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1} className={scss.navItem}>
                <Heart size={20} color="#9B9B9B" />
                <Typography variant="subtitle2" sx={{ color: "#5C5C5C" }}>
                  Закладки
                </Typography>
              </Stack>

              <Stack
                direction="row"
                spacing={1}
                className={scss.navItem}
                onClick={handleOpen}
                sx={{ cursor: "pointer" }}
              >
                <CircleUserRound size={20} color="#9B9B9B" />
                <Typography variant="subtitle2" sx={{ color: "#5C5C5C" }}>
                  {user ? user.name : "Профиль"}
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </Box>
      </div>
      <SideBar open={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <UserProfileModal
        open={open}
        onClose={handleClose}
        user={
          user && { id: Number(user.id), name: user.name, email: user.email }
        }
      />
    </Box>
  );
};

export default Header;
