import axios from "axios";
import Constants from "expo-constants";

// Em desenvolvimento, usa o IP do computador que está rodando o Expo,
// assim o celular acha a API na porta 3333 sem precisar editar o código.
const host = Constants.expoConfig?.hostUri?.split(":")[0] ?? "localhost";

export const API_URL = `http://${host}:3333`;

const api = axios.create({
  baseURL: API_URL,
});

export default api;
