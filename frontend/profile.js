document.addEventListener("DOMContentLoaded", async () => {
    const token = localStorage.getItem("token");

    if (!token) {
        alert("You are not logged in! Redirecting to login page.");
        window.location.href = "login.html"; // Redirect to login if token is missing
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/profile", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error("Failed to fetch profile data");
        }

        const data = await response.json();
        console.log("Profile Data:", data); // Debugging log

        // Update the profile page with fetched data
        document.getElementById("username").textContent = data.username;
        document.getElementById("phone").textContent = data.contact; // Contact is phone number
        document.getElementById("email").textContent = "Not available"; // Email is not stored in the DB

    } catch (error) {
        console.error("Error fetching profile:", error);
        alert("Error fetching profile. Please login again.");
        localStorage.removeItem("token");
        window.location.href = "login.html"; // Redirect to login on error
    }
});
