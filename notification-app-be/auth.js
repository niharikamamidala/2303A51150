const axios = require("axios");

async function getToken() {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/auth",
      {
        email: "2303a51150@sru.edu.in",
        name: "mamidala niharika",
        rollNo: "2303A51150",
        accessCode: "bDreAq",
        clientID: '0e28fac5-7ab6-4021-b8a4-4d085dd2fac6',
        clientSecret: 'zUtuzqmpYKjGDuMu'
      }
    );

    console.log(response.data);
  } catch (error) {
    console.log(error.response?.data || error.message);
  }
}

getToken();