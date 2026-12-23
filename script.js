const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isExpanded = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isExpanded);

});

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

document.addEventListener("click", (event) => {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});

const sections = document.querySelectorAll("section[id]");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const activeLink = document.querySelector(
                `.nav-links a[href$="#${entry.target.id}"]`
            );

            document.querySelectorAll(".nav-links a").forEach((link) => {
                link.classList.remove("active");
            });

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

}, {
    rootMargin: "-25% 0px -65% 0px"
});

sections.forEach((section) => {
    sectionObserver.observe(section);
});

const copyEmailButton = document.querySelector("#copy-email");

copyEmailButton.addEventListener("click", async () => {

    try {
        await navigator.clipboard.writeText("michaelojimah1@gmail.com");

        copyEmailButton.textContent = "Email Copied!";

        setTimeout(() => {
            copyEmailButton.textContent = "Copy Email Address";
        }, 2000);

    } catch (error) {
        copyEmailButton.textContent = "Copy Failed";
    }

});