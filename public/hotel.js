const bookNowButton = document.getElementById('bookNowButton');
const popupOverlay = document.getElementById('popupOverlay');
const popupModal = document.getElementById('popupModal');
const closePopup = document.getElementById('closePopup');

bookNowButton.addEventListener('click', (e) => {
    e.preventDefault(); // Prevent default link behavior
    popupOverlay.style.display = 'block';
    popupModal.style.display = 'block';
});

closePopup.addEventListener('click', () => {
    popupOverlay.style.display = 'none';
    popupModal.style.display = 'none';
});

popupOverlay.addEventListener('click', () => {
    popupOverlay.style.display = 'none';
    popupModal.style.display = 'none';
});