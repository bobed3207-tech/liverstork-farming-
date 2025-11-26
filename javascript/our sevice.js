// Our Service Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Add interactivity to service items
    const services = document.querySelectorAll('.service');

    services.forEach(service => {
        service.addEventListener('click', function() {
            // Toggle a class for visual feedback
            this.classList.toggle('selected');
        });
    });
});
