document.addEventListener('DOMContentLoaded', () => {
    
    
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnails img');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

  
    if (mainImage && thumbnails.length > 0) {
        
  
        if (thumbnails[0]) {
            thumbnails[0].classList.add('active-thumb');
        }

        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', function() {
                const newImageSrc = this.getAttribute('src');
                
                // Fade Out
                mainImage.style.opacity = 0;

                setTimeout(() => {
                    // Image Swap
                    mainImage.setAttribute('src', newImageSrc);
                    mainImage.setAttribute('alt', `Main Display: ${this.getAttribute('alt')}`);

                    // Fade In
                    mainImage.style.opacity = 1;

                   
                    thumbnails.forEach(t => t.classList.remove('active-thumb'));
                    this.classList.add('active-thumb');
                }, 200); 
            });
        });
    }

    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
           
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
});