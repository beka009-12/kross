"use client";
import { FC } from "react";
import {
  Box,
  Typography,
  Stack,
  Modal,
  Fade,
  Backdrop,
  Avatar,
  Button,
  Divider,
  IconButton,
} from "@mui/material";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";

interface UserProfileModalProps {
  open: boolean;
  onClose: () => void;
  user: { id: number; name: string; email: string } | undefined;
}

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 380,
  bgcolor: "background.paper",
  borderRadius: "20px",
  boxShadow: "0px 20px 40px rgba(0, 0, 0, 0.1)",
  p: 4,
  outline: "none",
};

const UserProfileModal: FC<UserProfileModalProps> = ({
  open,
  onClose,
  user,
}) => {
  const router = useRouter();

  return (
    <Modal
      open={open}
      onClose={onClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{ backdrop: { timeout: 500 } }}
    >
      <Fade in={open}>
        <Box sx={modalStyle}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mb: 2 }}
          >
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              Профиль
            </Typography>
            <IconButton onClick={onClose} size="small">
              <X size={20} />
            </IconButton>
          </Stack>

          <Divider sx={{ mb: 3 }} />

          {user ? (
            <Stack alignItems="center" spacing={2}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: "#e7f6ff",
                  color: "#1976d2",
                  fontSize: "32px",
                  fontWeight: 600,
                }}
              >
                {user.name.charAt(0).toUpperCase()}
              </Avatar>

              <Box sx={{ textAlign: "center" }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {user.name}
                </Typography>
                <Typography variant="body2" sx={{ color: "#9D9D9D" }}>
                  {user.email}
                </Typography>
              </Box>

              <Box sx={{ width: "100%", mt: 2 }}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  sx={{ py: 1 }}
                >
                  <Typography color="text.secondary">
                    ID Пользователя:
                  </Typography>
                  <Typography sx={{ fontWeight: 500 }}>#{user.id}</Typography>
                </Stack>
              </Box>
            </Stack>
          ) : (
            <Stack spacing={2} alignItems="center" sx={{ py: 4 }}>
              <Typography>Вы не авторизованы</Typography>
              <Button variant="contained" onClick={() => router.push("/auth")}>
                Войти
              </Button>
            </Stack>
          )}
        </Box>
      </Fade>
    </Modal>
  );
};

export default UserProfileModal;
