let currentPage = 1;
const totalPages = 4;

function toggleMenu() {

    // Hide current page
    document.getElementById("page" + currentPage).style.display = "none";

    // Go to next page
    currentPage++;

    // Return to page 1 after page 4
    if (currentPage > totalPages) {
        currentPage = 1;
    }

    // Show next page
    document.getElementById("page" + currentPage).style.display = "block";
}