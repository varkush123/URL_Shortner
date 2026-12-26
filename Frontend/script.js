// Get HTML elements
const originalUrlInput = document.getElementById("originalUrl");
const shortenBtn = document.getElementById("shortenBtn");
const resultSection = document.getElementById("result");
const shortUrlElement = document.getElementById("shortUrl");
const copyBtn = document.getElementById("copyBtn");


// Shorten URL when button is clicked
shortenBtn.addEventListener("click", async function () {

    const originalUrl = originalUrlInput.value.trim();

    // Check if input is empty
    if (!originalUrl) {
        alert("Please enter a URL!");
        return;
    }

    // Change button text while processing
    shortenBtn.textContent = "Shortening...";
    shortenBtn.disabled = true;

    try {

        // Send URL to FastAPI backend
        const response = await fetch("http://127.0.0.1:8000/api/shorten", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                original_url: originalUrl
            })
        });

        const data = await response.json();

        // Handle API errors
        if (!response.ok) {
            throw new Error(data.detail || "Something went wrong");
        }

        // Display generated short URL
        shortUrlElement.textContent = data.short_url;
        shortUrlElement.href = data.short_url;

        resultSection.hidden = false;

    } catch (error) {

        alert(error.message);

    } finally {

        // Reset button
        shortenBtn.textContent = "⚡ Shorten URL";
        shortenBtn.disabled = false;

    }

});


// Copy generated URL
copyBtn.addEventListener("click", async function () {

    const shortUrl = shortUrlElement.href;

    try {
        await navigator.clipboard.writeText(shortUrl);
        copyBtn.textContent = "Copied!";

    } catch (error) {
        alert("Unable to copy URL");
    }

});
