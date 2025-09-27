import { useState, type FormEvent } from "react";
import { useAuth } from "../store/authStore";
import { rolePath } from "../routes/role-path";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardActions,
  TextField,
  Typography,
  Alert,
  CircularProgress,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { api } from "../service/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const nav = useNavigate();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError("");

    // client-side validatsiya
    let valid = true;
    if (!email) {
      setEmailError("Email majburiy");
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Email noto‘g‘ri formatda");
      valid = false;
    } else {
      setEmailError("");
    }

    if (!password) {
      setPasswordError("Parol majburiy");
      valid = false;
    } else if (password.length < 6) {
      setPasswordError("Parol kamida 6 ta belgidan iborat bo‘lishi kerak");
      valid = false;
    } else {
      setPasswordError("");
    }

    if (!valid) return;

    try {
      setLoading(true);
      const { data } = await api.post("/auth/login", { email, password });
      // muvaffaqiyatli kirish
      login(data.access_token, data.user);
      nav(rolePath[data.user.role as keyof typeof rolePath], { replace: true });
    } catch (err: any) {
      console.error("Login error:", err);

      // axios strukturasi: err.response?.status va err.response?.data?.message
      const status = err?.response?.status;
      const serverMessage = err?.response?.data?.message || err?.message || "Server xatosi";

      if (status === 401) {
        // notoʻgʻri email/parol
        setFormError("Email yoki parol noto‘g‘ri");
        setPassword(""); // xavfsizlik uchun parolni tozalash
      } else {
        // boshqa xatolar: network, 500 va hokazo
        setFormError(serverMessage);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full h-screen flex items-center justify-center">
      <Card sx={{ maxWidth: 400, width: "100%" }}>
        <CardHeader
          title={<Typography variant="h6">Login to your account</Typography>}
        />
        <CardContent>
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            {formError && <Alert severity="error">{formError}</Alert>}

            <TextField
              id="email"
              label="Email"
              type="email"
              value={email}
              placeholder="m@example.com"
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
              error={!!emailError}
              helperText={emailError}
            />
            <TextField
              id="password"
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              error={!!passwordError}
              helperText={passwordError}
            />

            <Button type="submit" variant="contained" fullWidth disabled={loading}>
              {loading ? <CircularProgress size={20} /> : "Login"}
            </Button>
          </form>
        </CardContent>
        <CardActions sx={{ justifyContent: "flex-end" }}>
          <Button size="small">Forgot your password?</Button>
        </CardActions>
      </Card>
    </div>
  );
};

export default Login;
