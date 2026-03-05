/* eslint-disable @next/next/no-img-element */
"use client";
import { FC } from "react";
import scss from "./Product.module.scss";
import {
  Box,
  Button,
  TextField,
  Typography,
  Stack,
  CircularProgress,
  InputAdornment,
} from "@mui/material";
import { useCreateProduct } from "@/src/api/admin";
import { useForm, useWatch } from "react-hook-form";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { PackagePlus, ChevronLeft } from "lucide-react";

const Product: FC = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ADMIN.createProductReq>();

  const { mutateAsync: createProductFn, isPending } = useCreateProduct();
  const imageUrl = useWatch({ control, name: "image" });

  const onSubmit = async (data: ADMIN.createProductReq) => {
    try {
      await createProductFn(data);
      toast.success("Продукт успешно добавлен!");
      reset();
    } catch (error) {
      toast.error("Ошибка при создании продукта");
      console.error(error);
    }
  };

  return (
    <Box className={scss.product}>
      <Box className="container">
        <Box className={scss.navigation}>
          <Button
            onClick={() => router.push("/home")}
            startIcon={<ChevronLeft size={20} />}
            className={scss.backBtn}
          >
            Вернуться на главную
          </Button>
        </Box>

        <Box className={scss.content}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 4 }}>
            <Box className={scss.iconHeader}>
              <PackagePlus size={24} color="#1976d2" />
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 800, color: "#2c3e50" }}>
              Новый товар
            </Typography>
          </Stack>

          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={3}>
              <TextField
                fullWidth
                label="Название модели"
                placeholder="Например: Nike Air Max 90"
                {...register("title", { required: "Название обязательно" })}
                error={!!errors.title}
                helperText={errors.title?.message}
              />

              <TextField
                fullWidth
                label="Цена"
                type="number"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">₽</InputAdornment>
                  ),
                }}
                {...register("price", {
                  required: "Укажите цену",
                  valueAsNumber: true,
                })}
                error={!!errors.price}
                helperText={errors.price?.message}
              />

              <TextField
                fullWidth
                label="Ссылка на изображение"
                {...register("image", { required: "Вставьте URL" })}
                error={!!errors.image}
                helperText={errors.image?.message}
              />

              {imageUrl && (
                <Box className={scss.imagePreviewCard}>
                  <Box className={scss.previewBox}>
                    <img
                      src={imageUrl}
                      alt="preview"
                      onError={(e) =>
                        (e.currentTarget.src =
                          "https://via.placeholder.com/300?text=Invalid+URL")
                      }
                    />
                  </Box>
                </Box>
              )}

              <Button
                type="submit"
                variant="contained"
                disabled={isPending}
                className={scss.submitBtn}
                fullWidth
              >
                {isPending ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Создать товар"
                )}
              </Button>
            </Stack>
          </form>
        </Box>
      </Box>
    </Box>
  );
};

export default Product;
