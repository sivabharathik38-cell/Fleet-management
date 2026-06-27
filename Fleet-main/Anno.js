document.addEventListener("DOMContentLoaded", function() {
    const box = document.getElementById("announcementBox");
    box.style.transition = "left 1s ease-out";
    box.style.left = "50px";
});

function updateAnnouncement() {
    const newText = document.getElementById("announcementInput").value;
    if (newText.trim() !== "") {
        document.getElementById("announcementText").innerText = newText;
    }
}
