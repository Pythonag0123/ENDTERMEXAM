document.getElementById("loginBtn").addEventListener("click", async () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const messageDiv = document.getElementById("message");

    messageDiv.textContent = "Logging in...";
    messageDiv.className = "";

    try {
        const res = await fetch("/login", { // Relative path since we serve from backend
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
            messageDiv.textContent = data.message;
            messageDiv.className = "success";
            console.log("Login successful:", data);
        } else {
            messageDiv.textContent = data.message || "Login failed";
            messageDiv.className = "error";
            console.error("Login failed:", data);
        }
    } catch (error) {
        messageDiv.textContent = "Network error. Please try again.";
        messageDiv.className = "error";
        console.error("Error:", error);
    }
});
