const axios = require("axios");

async function register() {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/register",
      {
        email: "2303a51150@sru.edu.in",
        name: "Mamidala Niharika",
        mobileNo: "8179404816",
        githubUsername: "niharikamamidala",
        rollNo: "2303A51150",
        accessCode: "bDreAq"
      }
    );

    console.log(response.data);
  } catch (error) {
    console.log(error.response?.data || error.message);
  }
}

register();