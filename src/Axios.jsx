import axios from "axios";
import { PixelBaseURL } from "./constant/Constant";
const Axios = axios.create({
  baseURL: PixelBaseURL,
});

export const AxiosBanner = axios.create({
  baseURL:"https://api.nasa.gov/",
})

export default Axios;
