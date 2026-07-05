document.addEventListener("DOMContentLoaded", () => {

    const titleElement = document.getElementById("destination-title");
    const gridElement = document.getElementById("masonry-grid");
    const loadingElement = document.getElementById("loading-message");
    const errorElement = document.getElementById("error-message");

        // main function...
    function initDestinationPage() {
        const params = new URLSearchParams(window.location.search);
        const placeKey = params.get("place");

        if(!placeKey) {
            showError("No destination specified.");
            return;
        }

        fetchData(placeKey);
    }

    // Data fetching function......
    //  async function brings data from the data.json.

    async function  fetchData(placeKey) {
        try {
            const response = await fetch("../../Database/data.json");

            if(!response.ok) {
                throw new Error("Data file not Found. (data.json.missing)");
            }
            const allData = await response.json();

            const destination = allData[placeKey.toLowerCase()];

            if(destination && destination.images) {
                updatePage(destination);
            }else {
                throw new Error("Destination not found in data.");
            }
        } catch(error) {
            console.error("Error fetching destination data: ", error);
            showError(error.message);
        }
    }

    //  page update function...., it adds dynamic content

    function updatePage(destination) {
        document.title = `GlobzVerse - ${destination.title}`;

        titleElement.textContent = destination.title;

        destination.images.forEach((imageurl, index) => {
            const wrapper = document.createElement("div");
            wrapper.className = "image-wrapper skeleton-loading";
            wrapper.style.setProperty("--i", index);

            const img = document.createElement("img");
            img.src = imageurl;
            img.alt = `Image ${index+1} of ${destination.title}`;
            img.loading = "lazy";

            img.onload = () => {
                wrapper.classList.remove("skeleton-loading");
                img.classList.add("animate-in");
            };

            img.onerror = () => {
                wrapper.classList.remove("skeleton-loading");
                wrapper.classList.add("image-error");

                console.warn(`Failed to load image: ${imageurl}`);
            }

            wrapper.appendChild(img);
            gridElement.appendChild(wrapper);
        });

        loadingElement.style.display = "none";
    }

    // ERROR HANDLING FUNCTION
    //  to show error messages on screen.
    function showError(message) {
        loadingElement.style.display = "none";
        titleElement.style.display = "none";

        errorElement.style.display = "block";

        document.title = "GlobzVerse - Error";
    }

    //  Run initializer
    initDestinationPage();
})