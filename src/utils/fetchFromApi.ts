import axios from "axios";

const BASE_URL = "https://youtube138.p.rapidapi.com";

//we will call the api
export const fetchFromApi = async (url: string) => {
  const options = {
    method: "GET",
    url: `${BASE_URL}/${url}`,
    headers: {
      "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY || "",
      "x-rapidapi-host": "youtube138.p.rapidapi.com",
    },
  };

  try {
    const { data } = await axios.request(options);
    return data;
  } catch (error) {
    console.error("API Error:", error);
    return null;
  }
};
