import axios from "axios";

const apiId = process.env.API_ID;
const apiKey = process.env.API_KEY;
const apiURL = process.env.API_URL;

export async function handleCortexRoute() {
  console.log("teste");

  try {
    const response = await axios.post(apiURL, {
      headers: {
        "x-xdr-auth-id": JSON.stringify(apiId),
        Authorization: apiKey,
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error making API request:", error);
  }
}
