import axios from "axios";
import type { LoginFormProps, LoginResponse } from "../../components/loginForm/LoginForm.types";

export const Login = async (data: LoginFormProps):Promise<LoginResponse> => {
  const response = await axios.post("https://api.tuapp.com/login", data, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return response.data;
};
