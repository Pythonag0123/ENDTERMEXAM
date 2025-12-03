document.getElementById("registerBtn").addEventListener("click", async () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const messageDiv = document.getElementById("message");

    if (!email || !password) {
        messageDiv.textContent = "Please fill in all fields.";
        messageDiv.className = "error";
        return;
    }

    messageDiv.textContent = "Registering...";
    messageDiv.className = "";

    try {
        const res = await fetch("/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
            messageDiv.textContent = data.message;
            messageDiv.className = "success";
            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);
        } else {
            messageDiv.textContent = data.message || "Registration failed";
            messageDiv.className = "error";
        }
    } catch (error) {
        messageDiv.textContent = "Network error. Please try again.";
        messageDiv.className = "error";
        console.error("Error:", error);
    }
});
