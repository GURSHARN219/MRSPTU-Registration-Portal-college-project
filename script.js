const profileInput = document.getElementById('profile');
const profilePreview = document.getElementById('profilePreview');
const profileImage = document.getElementById('profileImage');
const plusIcon = document.querySelector('.plus-icon');

profilePreview.addEventListener('click', () => {
  profileInput.click();
});

profileInput.addEventListener('change', () => {
  const file = profileInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      profileImage.src = e.target.result;
      profileImage.style.display = 'block';
      plusIcon.style.display = 'none';
    };
    reader.readAsDataURL(file);
  }
});

// Signature Preview
document.getElementById('signature')
    .addEventListener('change', function(event) {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
          document.getElementById('signaturePreview').style.display = 'block';
          document.getElementById('signaturePreview').src = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
