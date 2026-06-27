function showCounts() {
    document.getElementById('busCount').innerText = 62;
    document.getElementById('studentCount').innerText = 50;
    document.getElementById('seatCount').innerText = 59;
}


function enlargeImage(img) {
  const popup = document.getElementById('popup');
  const popupImg = document.getElementById('popup-img');
  popupImg.src = img.src;
  popup.classList.add('active');
}
function closePopup() {
  document.getElementById('popup').classList.remove('active');
}