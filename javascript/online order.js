// Online Order Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const photoUpload = document.getElementById('photo-upload');
    const photoPreview = document.getElementById('photo-preview');
    const orderForm = document.getElementById('order-form');

    // Handle photo upload preview
    photoUpload.addEventListener('change', function(event) {
        photoPreview.innerHTML = ''; // Clear previous previews
        const files = event.target.files;

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.alt = file.name;
                    photoPreview.appendChild(img);
                };
                reader.readAsDataURL(file);
            }
        }
    });

    // Handle form submission
    orderForm.addEventListener('submit', function(event) {
        event.preventDefault();
        // Here you would typically send the form data to a server
        // For now, we'll just show an alert
        alert('Order submitted successfully! We will contact you soon.');
        orderForm.reset();
        photoPreview.innerHTML = '';
    });
});
