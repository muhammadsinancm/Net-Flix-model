import axios from "axios";
import { API_KEY } from "./constant/Constant";

export const searchVideos = async () => {
  const response = await axios.get("https://api.pexels.com/videos/search", {
    headers: {
      Authorization: API_KEY,
    },
    params: {
      query: 'cars',
      per_page: 20,
    }
  });

  return response.data;
};
