// Home Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Add click event to animal cards
    const animalCards = document.querySelectorAll('.animal-card');
    animalCards.forEach(card => {
        card.addEventListener('click', function() {
            const animalName = this.querySelector('h3').textContent;
            const animalPrice = this.querySelector('.price').textContent;
            alert(`You selected: ${animalName} (${animalPrice}). Visit our Online Order page to purchase this animal.`);
        });
    });
    
    // Add animation to hero section
    const hero = document.getElementById('hero');
    hero.style.opacity = '0';
    hero.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        hero.style.transition = 'opacity 1s, transform 1s';
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }, 300);
    
    // Add hover effects to importance items
    const importanceItems = document.querySelectorAll('.importance-item');
    importanceItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 6px 12px rgba(0,0,0,0.1)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'none';
        });
    });
});