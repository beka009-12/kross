"use client";
import { FC, useState } from "react";
import scss from "./Register.module.scss";
import { Box, Button } from "@mui/material";
import { useForm } from "react-hook-form";
import { useSignIn, useSighUp } from "@/src/api/auth";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const Register: FC = () => {
  const [isLogin, setIsLogin] = useState(false);

  const router = useRouter();

  const { mutateAsync: signinFn, isPending: isSignInPending } = useSignIn();
  const { mutateAsync: signupFn, isPending: isSignUpPending } = useSighUp();

  const isPending = isSignInPending || isSignUpPending;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AUTH.signupReq & AUTH.signinReq>();

  const onSubmit = async (data: AUTH.signupReq & AUTH.signinReq) => {
    try {
      let response;

      if (isLogin) {
        response = await signinFn({
          email: data.email,
          password: data.password,
        });
        toast.success("Вход выполнен успешно!");
      } else {
        response = await signupFn(data);
        toast.success("Регистрация прошла успешно");
      }

      if (response.token) {
        localStorage.setItem("token", response.token);
      }

      router.push("/home");
      reset();
    } catch (e) {
      toast.error(isLogin ? "Ошибка при входе" : "Ошибка при регистрации");
      console.error(e);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    reset();
  };

  return (
    <Box className={scss.Register}>
      <Box className="container">
        <Box className={scss.content}>
          <form className={scss.form} onSubmit={handleSubmit(onSubmit)}>
            <h2>{isLogin ? "С возвращением!" : "Создать аккаунт"}</h2>
            <p>
              {isLogin
                ? "Введите данные для входа в систему"
                : "Введите ваши данные для регистрации"}
            </p>

            {!isLogin && (
              <Box className={scss.inputField}>
                <label>Имя</label>
                <input
                  {...register("name", {
                    required: !isLogin ? "Имя обязательно" : false,
                  })}
                  placeholder="Иван Иванов"
                  className={errors.name ? scss.errorInput : ""}
                />
                {errors.name && <span>{errors.name.message}</span>}
              </Box>
            )}

            <Box className={scss.inputField}>
              <label>Email</label>
              <input
                {...register("email", {
                  required: "Email обязателен",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Некорректный email",
                  },
                })}
                placeholder="example@mail.com"
                className={errors.email ? scss.errorInput : ""}
              />
              {errors.email && <span>{errors.email.message}</span>}
            </Box>

            <Box className={scss.inputField}>
              <label>Пароль</label>
              <input
                type="password"
                {...register("password", {
                  required: "Пароль обязателен",
                  minLength: isLogin
                    ? undefined
                    : { value: 6, message: "Минимум 6 символов" },
                })}
                placeholder="••••••••"
                className={errors.password ? scss.errorInput : ""}
              />
              {errors.password && <span>{errors.password.message}</span>}
            </Box>

            <Button
              type="submit"
              disabled={isPending}
              variant="contained"
              fullWidth
            >
              {isPending
                ? "Загрузка..."
                : isLogin
                  ? "Войти"
                  : "Зарегистрироваться"}
            </Button>

            <Box className={scss.footer}>
              {isLogin ? "Нет аккаунта?" : "Есть аккаунт?"}
              <span onClick={toggleMode} className={scss.toggleLink}>
                {isLogin ? " Зарегистрироваться" : " Войти"}
              </span>
            </Box>
          </form>
        </Box>
      </Box>
    </Box>
  );
};

export default Register;
