"use client";
import { FC, useState, useMemo } from "react";
import { Box, Typography, Stack, CircularProgress } from "@mui/material";
import { Search } from "lucide-react";
import scss from "./HomePage.module.scss";
import Card from "@/src/ui/Card";
import { useGetProduct } from "@/src/api/admin";

const HomePage: FC = () => {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useGetProduct();

  const filteredProducts = useMemo(() => {
    if (!data?.products || !Array.isArray(data.products)) {
      return [];
    }

    if (search.trim() === "") {
      return data.products;
    }

    return data.products.filter((item) =>
      item.title?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  return (
    <Box className={scss.homePage} component="section">
      <div className="container">
        <Box className={scss.wrapper}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={2}
            sx={{ mb: 5 }}
          >
            <Typography variant="h4" sx={{ fontWeight: 800, color: "#000" }}>
              Все кроссовки
            </Typography>

            <Box className={scss.searchWrapper}>
              <Search size={18} color="#E0E0E0" className={scss.searchIcon} />
              <input
                type="text"
                placeholder="Поиск..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </Box>
          </Stack>

          {isLoading ? (
            <Stack alignItems="center" sx={{ py: 10 }}>
              <CircularProgress />
            </Stack>
          ) : (
            <>
              <Box className={scss.gridCards}>
                {filteredProducts.map((item) => (
                  <Card
                    id={item.id}
                    key={item.id}
                    title={item.title}
                    price={item.price}
                    imageUrl={item.image}
                  />
                ))}
              </Box>

              {filteredProducts.length === 0 && (
                <Stack alignItems="center" sx={{ py: 10 }}>
                  <Typography variant="h6" color="text.secondary">
                    Ничего не найдено
                  </Typography>
                </Stack>
              )}
            </>
          )}
        </Box>
      </div>
    </Box>
  );
};

export default HomePage;
