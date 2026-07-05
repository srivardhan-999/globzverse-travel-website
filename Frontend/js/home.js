

document.addEventListener("DOMContentLoaded", () => {

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobileMenu");
    const closeMenu = document.getElementById("closeMenu");

    // Check if elements exist before adding event listeners
    if (hamburger && mobileMenu) {
        // Open menu
        hamburger.addEventListener("click", (e) => {
            e.stopPropagation();
            hamburger.classList.toggle("active");
            mobileMenu.classList.toggle("active");
            document.body.style.overflow = mobileMenu.classList.contains("active") ? "hidden" : "";
        });
    }

    if (closeMenu && mobileMenu) {
        // Close menu
        closeMenu.addEventListener("click", (e) => {
            e.stopPropagation();
            hamburger.classList.remove("active");
            mobileMenu.classList.remove("active");
            document.body.style.overflow = "";
        });
    }

    // Close menu on outside click
    document.addEventListener("click", (e) => {
        if (mobileMenu && hamburger && mobileMenu.classList.contains("active") && 
            !mobileMenu.contains(e.target) && 
            !hamburger.contains(e.target)) {
            hamburger.classList.remove("active");
            mobileMenu.classList.remove("active");
            document.body.style.overflow = "";
        }
    });

    // ===== PROFILE MANAGEMENT =====
    const desktopProfile = document.getElementById("desktop-profile");
    const mobileProfile = document.getElementById("mobile-profile");
    const signupBtn = document.querySelector("#signup-btn");
    const navRight = document.querySelector(".nav-right");
    // Hardcoded user data
    let currentUser = null;

    function updateNavbar() {
        if (currentUser) {
            // Hide signup button
            navbar.classList.add("logged-in");
            document.getElementById("desktop-username").textContent =
                currentUser.name;

            document.getElementById("mobile-username").textContent =
                currentUser.name;

            document.querySelector(".desktop-pfp").src =
                currentUser.profileImage;

            document.querySelector(".mobile-pfp").src =
                currentUser.profileImage;
        } else {

            navbar.classList.remove("logged-in");
        }
    }

    // Initial update
    updateNavbar();
    

    // Logout functionality
    const logoutBtns = document.querySelectorAll(".logout");
    logoutBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            console.log("logout clicked");
            e.preventDefault();
            currentUser = null;
            updateNavbar();
            
        });
    });

    // ===== EXPLORE BUTTON =====
    const explore_btn = document.getElementById("explore-btn");
    const text_p = document.getElementById("description");
    
    if (explore_btn && text_p) {
        explore_btn.addEventListener("click", () => {
            text_p.classList.toggle("expanded");
            if (text_p.classList.contains("expanded")) {
                explore_btn.textContent = "Show Less";
                explore_btn.style.fontSize = "0.6rem";
            } else {
                explore_btn.textContent = "Explore";
                explore_btn.style.fontSize = "0.9rem";
            }
        });
    }

    // ===== SHOW MORE BUTTON =====
    const show_btn = document.getElementById("show-more");
    const popularGrid = document.querySelector(".popular-grid");
    
    if (show_btn && popularGrid) {
        show_btn.addEventListener("click", (e) => {
            e.preventDefault();
            popularGrid.classList.toggle("collapsed");
            if (popularGrid.classList.contains("collapsed")) {
                show_btn.textContent = "Show More";
            } else {
                show_btn.textContent = "Show Less";
            }
        });
    }

    // ===== FILTER BUTTONS =====
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });
            button.classList.add("active");
            currentFilter = button.dataset.filter;
            if (placesGrid) placesGrid.classList.add("collapsed");
            updateCards();
        });
    });

    // ===== SEARCH AND FILTER =====
    const cards = document.querySelectorAll(".places-card");
    const search = document.getElementById("search-dest");
    const placesGrid = document.querySelector(".places-grid");
    const viewBtn = document.getElementById("view-more-btn");
    const viewMoreContainer = document.querySelector(".places-view-more");
    const notFoundMsg = document.getElementById("no-results-message");

    let currentFilter = "all";
    let currentSearch = "";

    function updateCards() {
        let visibleCount = 0;
        cards.forEach(card => {
            const category = card.dataset.category;
            const span = card.querySelector("span");
            const h3 = card.querySelector("h3");
            
            // Skip if elements don't exist
            if (!span || !h3) return;
            
            const country = span.textContent.toLowerCase();
            const city = h3.textContent.toLowerCase();

            const matchesFilter = currentFilter === "all" || category === currentFilter;
            const matchesSearch = country.includes(currentSearch) || city.includes(currentSearch);
            
            if (matchesFilter && matchesSearch) {
                if (placesGrid && placesGrid.classList.contains("collapsed") && visibleCount >= 6) {
                    card.style.display = "none";
                } else {
                    card.style.display = "";
                }
                visibleCount++;
            } else {
                card.style.display = "none";
            }
        });

        if (notFoundMsg) {
            notFoundMsg.style.display = visibleCount === 0 ? "block" : "none";
        }

        if (viewMoreContainer) {
            viewMoreContainer.style.display = visibleCount > 6 ? "flex" : "none";
        }

        if (viewBtn && placesGrid) {
            viewBtn.textContent = placesGrid.classList.contains("collapsed") ? "View More" : "View Less";
        }
    }

    if (search && placesGrid) {
        search.addEventListener("input", () => {
            currentSearch = search.value.toLowerCase().trim();
            placesGrid.classList.add("collapsed");
            updateCards();
        });
    }

    if (placesGrid) {
        placesGrid.classList.add("collapsed");
    }

    if (viewBtn && placesGrid) {
        viewBtn.addEventListener("click", (e) => {
            e.preventDefault();
            placesGrid.classList.toggle("collapsed");
            updateCards();
        });
    }

    // Initial card update
    updateCards();

    // ===== FAQ ACCORDION =====
    const faqItems = document.querySelectorAll(".faq-item");
    if (faqItems.length > 0) {
        faqItems.forEach((item) => {
            const question = item.querySelector(".faq-question");
            if (question) {
                question.addEventListener("click", () => {
                    item.classList.toggle("active");
                });
            }
        });
    }

    

    function handleCardClick(event) {
        event.preventDefault();
        const card = event.currentTarget;
        const titleElement = card.querySelector("h3");
        
        if(titleElement) {
            const placeName = titleElement.textContent.trim();
            const placKey = placeName.toLowerCase();

            window.location.href = `destination.html?place=${placKey}`;
        }
    }

    const allCards = document.querySelectorAll(".popular-card, .places-card");
    if(allCards.length > 0) {
        allCards.forEach((card) => {
            card.addEventListener("click", handleCardClick);
        })
    }
    
});