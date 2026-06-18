const axios = require("axios");

// Priority weights
const WEIGHTS = {
    Placement: 3,
    Result: 2,
    Event: 1
};

// Calculate priority score
function calculatePriority(notification) {
    const weight = WEIGHTS[notification.Type] || 0;
    const timestamp = new Date(notification.Timestamp).getTime();

    return (weight * 10000000000000) + timestamp;
}

async function getTopNotifications() {
    try {

        // Replace with token received from auth.js
        const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzAzYTUxMTUwQHNydS5lZHUuaW4iLCJleHAiOjE3ODE3NjgyMDgsImlhdCI6MTc4MTc2NzMwOCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjIzMTFmZDRhLWQ4Y2UtNDFhNi05ZmE0LTJkNzUzZTQ4Y2UzOSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im1hbWlkYWxhIG5paGFyaWthIiwic3ViIjoiMGUyOGZhYzUtN2FiNi00MDIxLWI4YTQtNGQwODVkZDJmYWM2In0sImVtYWlsIjoiMjMwM2E1MTE1MEBzcnUuZWR1LmluIiwibmFtZSI6Im1hbWlkYWxhIG5paGFyaWthIiwicm9sbE5vIjoiMjMwM2E1MTE1MCIsImFjY2Vzc0NvZGUiOiJiRHJlQXEiLCJjbGllbnRJRCI6IjBlMjhmYWM1LTdhYjYtNDAyMS1iOGE0LTRkMDg1ZGQyZmFjNiIsImNsaWVudFNlY3JldCI6InpVdHV6cW1wWUtqR0R1TXUifQ.3vjdNjF1kGoG5bjoP6Lmhbi0YhErUg6tG2nvoxUMosw';

        const response = await axios.get(
            "http://4.224.186.213/evaluation-service/notifications",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const notifications = response.data.notifications;

        const rankedNotifications = notifications.map(notification => ({
            ...notification,
            priorityScore: calculatePriority(notification)
        }));

        rankedNotifications.sort(
            (a, b) => b.priorityScore - a.priorityScore
        );

        const top10 = rankedNotifications.slice(0, 10);

        console.log("\n===== TOP 10 PRIORITY NOTIFICATIONS =====\n");

        top10.forEach((notification, index) => {
            console.log(`${index + 1}. ${notification.Type}`);
            console.log(`Message   : ${notification.Message}`);
            console.log(`ID        : ${notification.ID}`);
            console.log(`Timestamp : ${notification.Timestamp}`);
            console.log("----------------------------------------");
        });

    } catch (error) {

        if (error.response) {
            console.log("Status Code:", error.response.status);
            console.log("Response:", error.response.data);
        } else {
            console.log("Error:", error.message);
        }

    }
}

getTopNotifications();