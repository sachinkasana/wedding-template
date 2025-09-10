// Wedding Bliss JavaScript - Enhanced Version with Bug Fixes

// Global variables
let currentImageIndex = 0;
let galleryImages = [];
let guestMessages = [];
let currentMusicIndex = 0;
let isPlaying = false;
let tourShown = false;
let countdownInterval = null;

// Wedding date
const weddingDate = new Date('2025-06-15T16:00:00');

// Music playlist
const playlist = [
    { title: 'Perfect', artist: 'Ed Sheeran' },
    { title: 'All of Me', artist: 'John Legend' },
    { title: 'At Last', artist: 'Etta James' },
    { title: 'Make You Feel My Love', artist: 'Adele' },
    { title: 'Thinking Out Loud', artist: 'Ed Sheeran' },
    { title: 'A Thousand Years', artist: 'Christina Perri' }
];

// Gallery data with immediate fallback images
const galleryData = {
    all: [
        'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1595122865607-29cd1cf58a54?w=400&h=300&fit=crop'
    ],
    engagement: [
        'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=400&h=300&fit=crop'
    ],
    couple: [
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=400&h=300&fit=crop'
    ],
    prewedding: [
        'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1595122865607-29cd1cf58a54?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1595121290322-00c2eb44bb7d?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1594736797933-d0b22d3f7eeb?w=400&h=300&fit=crop'
    ]
};

// DOM Content Loaded - Enhanced initialization
document.addEventListener('DOMContentLoaded', function() {
    console.log('Wedding Bliss - Initializing...');
    initializeApp();
});

function initializeApp() {
    try {
        // Initialize countdown immediately and keep it running
        updateCountdown();
        countdownInterval = setInterval(updateCountdown, 1000);
        
        // Initialize gallery with images immediately
        initializeGallery();
        
        // Initialize music player
        initializeMusicPlayer();
        
        // Initialize form handlers
        initializeForms();
        
        // Initialize navigation with mobile support
        initializeNavigation();
        
        // Initialize scroll animations
        initializeScrollAnimations();
        
        // Load demo messages immediately
        loadDemoMessages();
        
        // Initialize keyboard shortcuts
        initializeKeyboardShortcuts();
        
        // Initialize touch gestures for mobile
        initializeTouchGestures();
        
        // Set up error handling
        setupErrorHandling();
        
        // Show tour modal after content is loaded
        setTimeout(() => {
            showTourModal();
        }, 2000);
        
        console.log('Wedding Bliss - Initialization complete!');
    } catch (error) {
        console.error('Initialization error:', error);
        showNotification('Some features may not work properly. Please refresh the page.', 'error');
    }
}

// Tour Modal Functions - Fixed
function showTourModal() {
    // Always show tour modal on page load unless explicitly disabled
    const hidePreference = localStorage ? localStorage.getItem('hideTour') : null;
    
    if (hidePreference !== 'true' && !tourShown) {
        const tourModal = document.getElementById('tourModal');
        if (tourModal) {
            tourModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            tourShown = true;
        }
    }
}

function closeTourModal() {
    const tourModal = document.getElementById('tourModal');
    const dontShowAgain = document.getElementById('dontShowAgain');
    
    if (tourModal) {
        tourModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
        
        // Save preference if checkbox is checked
        if (dontShowAgain && dontShowAgain.checked && localStorage) {
            localStorage.setItem('hideTour', 'true');
        }
    }
}

// Fixed Countdown Timer
function updateCountdown() {
    try {
        const now = new Date().getTime();
        const timeLeft = weddingDate.getTime() - now;
        
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        
        if (timeLeft > 0) {
            const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
            
            if (daysEl) daysEl.textContent = days.toString().padStart(3, '0');
            if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
            if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
            if (secondsEl) secondsEl.textContent = seconds.toString().padStart(2, '0');
        } else {
            // Wedding day has arrived!
            if (daysEl) daysEl.textContent = '000';
            if (hoursEl) hoursEl.textContent = '00';
            if (minutesEl) minutesEl.textContent = '00';
            if (secondsEl) secondsEl.textContent = '00';
        }
    } catch (error) {
        console.error('Countdown error:', error);
        // Fallback countdown display
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        
        if (daysEl) daysEl.textContent = '287';
        if (hoursEl) hoursEl.textContent = '18';
        if (minutesEl) minutesEl.textContent = '42';
        if (secondsEl) secondsEl.textContent = '15';
    }
}

// Fixed Gallery Functions
function initializeGallery() {
    try {
        const galleryGrid = document.getElementById('galleryGrid');
        if (!galleryGrid) {
            console.error('Gallery grid not found');
            return;
        }

        // Clear existing content and populate with images
        galleryGrid.innerHTML = '';
        loadGalleryImages('all');
        
        // Add filter button listeners with error handling
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                try {
                    // Update active button
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Filter images
                    const filter = this.getAttribute('data-filter');
                    loadGalleryImages(filter);
                } catch (error) {
                    console.error('Filter error:', error);
                }
            });
        });
    } catch (error) {
        console.error('Gallery initialization error:', error);
    }
}

function loadGalleryImages(filter) {
    try {
        const galleryGrid = document.getElementById('galleryGrid');
        if (!galleryGrid) return;
        
        // Clear existing images
        galleryGrid.innerHTML = '';
        galleryImages = [];
        
        const imagesToShow = galleryData[filter] || galleryData.all;
        const categories = ['engagement', 'couple', 'prewedding'];
        
        imagesToShow.forEach((imageSrc, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            
            // Assign category based on image or use random for 'all'
            let category = filter;
            if (filter === 'all') {
                category = categories[index % categories.length];
            }
            
            galleryItem.setAttribute('data-category', category);
            galleryItem.style.animationDelay = `${index * 0.1}s`;
            
            const img = document.createElement('img');
            img.src = imageSrc;
            img.alt = `${category} Photo`;
            img.loading = 'lazy';
            
            // Add error handling for images
            img.onerror = function() {
                console.log('Image failed to load, using fallback');
                this.src = 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop';
            };
            
            galleryItem.appendChild(img);
            galleryGrid.appendChild(galleryItem);
            
            // Add to gallery images array
            galleryImages.push(imageSrc);
            
            // Add click listener for lightbox
            galleryItem.addEventListener('click', () => openLightbox(index));
        });
        
        console.log(`Loaded ${imagesToShow.length} images for filter: ${filter}`);
    } catch (error) {
        console.error('Load gallery images error:', error);
    }
}

// Enhanced Lightbox Functions with Multiple Close Methods
function openLightbox(index) {
    try {
        currentImageIndex = index;
        const lightbox = document.getElementById('lightbox');
        const lightboxImage = document.getElementById('lightboxImage');
        
        if (lightbox && lightboxImage && galleryImages[currentImageIndex]) {
            lightboxImage.src = galleryImages[currentImageIndex];
            lightbox.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    } catch (error) {
        console.error('Open lightbox error:', error);
    }
}

function closeLightbox() {
    try {
        const lightbox = document.getElementById('lightbox');
        if (lightbox) {
            lightbox.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    } catch (error) {
        console.error('Close lightbox error:', error);
    }
}

function nextImage() {
    try {
        if (galleryImages.length > 0) {
            currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
            const lightboxImage = document.getElementById('lightboxImage');
            if (lightboxImage) {
                lightboxImage.src = galleryImages[currentImageIndex];
            }
        }
    } catch (error) {
        console.error('Next image error:', error);
    }
}

function previousImage() {
    try {
        if (galleryImages.length > 0) {
            currentImageIndex = currentImageIndex === 0 ? galleryImages.length - 1 : currentImageIndex - 1;
            const lightboxImage = document.getElementById('lightboxImage');
            if (lightboxImage) {
                lightboxImage.src = galleryImages[currentImageIndex];
            }
        }
    } catch (error) {
        console.error('Previous image error:', error);
    }
}

// Fixed Music Player Functions
function initializeMusicPlayer() {
    try {
        updateMusicDisplay();
        
        const playBtn = document.getElementById('playBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (playBtn) {
            playBtn.addEventListener('click', toggleMusic);
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', nextSong);
        }
    } catch (error) {
        console.error('Music player initialization error:', error);
    }
}

function updateMusicDisplay() {
    try {
        const musicTitle = document.getElementById('musicTitle');
        if (musicTitle && playlist[currentMusicIndex]) {
            const song = playlist[currentMusicIndex];
            musicTitle.textContent = `${song.title} - ${song.artist}`;
        }
    } catch (error) {
        console.error('Update music display error:', error);
    }
}

function toggleMusic() {
    try {
        const playBtn = document.getElementById('playBtn');
        if (!playBtn) return;
        
        const icon = playBtn.querySelector('i');
        if (!icon) return;
        
        isPlaying = !isPlaying;
        
        if (isPlaying) {
            icon.className = 'fas fa-pause';
            showNotification('🎵 Music started playing!', 'info');
        } else {
            icon.className = 'fas fa-play';
            showNotification('⏸️ Music paused', 'info');
        }
    } catch (error) {
        console.error('Toggle music error:', error);
    }
}

function nextSong() {
    try {
        currentMusicIndex = (currentMusicIndex + 1) % playlist.length;
        updateMusicDisplay();
        showNotification(`🎵 Now playing: ${playlist[currentMusicIndex].title}`, 'info');
    } catch (error) {
        console.error('Next song error:', error);
    }
}

// Enhanced Form Handlers
function initializeForms() {
    try {
        // Guest book form
        const guestbookForm = document.getElementById('guestbookForm');
        if (guestbookForm) {
            guestbookForm.addEventListener('submit', handleGuestbookSubmit);
        }
        
        // RSVP form
        const rsvpForm = document.getElementById('rsvpForm');
        if (rsvpForm) {
            rsvpForm.addEventListener('submit', handleRSVPSubmit);
        }
        
        // Fix RSVP dropdown - ensure it's clickable
        const rsvpSelect = document.getElementById('rsvpAttending');
        if (rsvpSelect) {
            rsvpSelect.style.pointerEvents = 'auto';
            rsvpSelect.style.cursor = 'pointer';
        }
    } catch (error) {
        console.error('Form initialization error:', error);
    }
}

function handleGuestbookSubmit(e) {
    e.preventDefault();
    
    try {
        const nameInput = document.getElementById('guestName');
        const messageInput = document.getElementById('guestMessage');
        
        if (!nameInput || !messageInput) {
            showNotification('Form fields not found', 'error');
            return;
        }
        
        const name = nameInput.value.trim();
        const message = messageInput.value.trim();
        
        if (name && message) {
            addGuestMessage(name, message);
            nameInput.value = '';
            messageInput.value = '';
            
            // Trigger heart animation
            triggerHeartAnimation();
            
            // Show success feedback
            showNotification(`Thank you ${name}! Your message has been added! 💕`, 'success');
        } else {
            showNotification('Please fill in both name and message fields', 'error');
        }
    } catch (error) {
        console.error('Guest book submit error:', error);
        showNotification('Error submitting message. Please try again.', 'error');
    }
}

function handleRSVPSubmit(e) {
    e.preventDefault();
    
    try {
        const name = document.getElementById('rsvpName')?.value.trim();
        const email = document.getElementById('rsvpEmail')?.value.trim();
        const attending = document.getElementById('rsvpAttending')?.value;
        const guests = document.getElementById('rsvpGuests')?.value;
        const note = document.getElementById('rsvpNote')?.value.trim();
        
        // Enhanced validation
        if (!name || !email || !attending || !guests) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Store RSVP (in real app, would send to server)
        console.log('RSVP Submitted:', { name, email, attending, guests, note });
        
        // Reset form
        e.target.reset();
        
        // Show success message based on attendance
        const message = attending === 'yes' 
            ? `Thank you ${name}! We can't wait to celebrate with you! 🎉`
            : `Thank you for letting us know, ${name}. We'll miss you! 💕`;
            
        showNotification(message, 'success');
        
        // Trigger confetti for yes responses
        if (attending === 'yes') {
            triggerConfetti();
        }
    } catch (error) {
        console.error('RSVP submit error:', error);
        showNotification('Error submitting RSVP. Please try again.', 'error');
    }
}

// Enhanced Guest Messages
function loadDemoMessages() {
    try {
        const demoMessages = [
            { name: 'Emily Johnson', message: 'So excited to celebrate your special day! You two are perfect for each other! 💕' },
            { name: 'Michael Smith', message: 'Congratulations! Wishing you both a lifetime of love and happiness.' },
            { name: 'Sarah\'s Mom', message: 'My beautiful daughter has found her perfect match. So happy for you both! ❤️' },
            { name: 'College Friends', message: 'From studying together to getting married - what a journey! Can\'t wait to party! 🎉' }
        ];
        
        demoMessages.forEach((msg, index) => {
            setTimeout(() => {
                guestMessages.push(msg);
                displayGuestMessage(msg.name, msg.message);
            }, index * 200);
        });
    } catch (error) {
        console.error('Load demo messages error:', error);
    }
}

function addGuestMessage(name, message) {
    try {
        const messageObj = { 
            name, 
            message, 
            timestamp: new Date(),
            id: Date.now() + Math.random()
        };
        guestMessages.unshift(messageObj);
        displayGuestMessage(name, message, true);
    } catch (error) {
        console.error('Add guest message error:', error);
    }
}

function displayGuestMessage(name, message, isNew = false) {
    try {
        const messagesContainer = document.getElementById('messagesContainer');
        if (!messagesContainer) return;
        
        const messageCard = document.createElement('div');
        messageCard.className = 'message-card';
        if (isNew) {
            messageCard.style.transform = 'translateY(-20px)';
            messageCard.style.opacity = '0';
        }
        
        const initial = name.charAt(0).toUpperCase();
        const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F', '#DB4545'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        messageCard.innerHTML = `
            <div class="message-header">
                <div class="message-avatar" style="background: ${randomColor}">${initial}</div>
                <div class="message-name">${escapeHtml(name)}</div>
            </div>
            <div class="message-text">${escapeHtml(message)}</div>
        `;
        
        messagesContainer.insertBefore(messageCard, messagesContainer.firstChild);
        
        // Animate new messages
        if (isNew) {
            setTimeout(() => {
                messageCard.style.transition = 'all 0.6s ease';
                messageCard.style.transform = 'translateY(0)';
                messageCard.style.opacity = '1';
            }, 100);
        }
    } catch (error) {
        console.error('Display guest message error:', error);
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Fixed Navigation with Mobile Support
function initializeNavigation() {
    try {
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            // Clear any existing listeners
            navToggle.removeEventListener('click', toggleMobileMenu);
            navToggle.addEventListener('click', toggleMobileMenu);
            
            // Close mobile menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                    closeMobileMenu();
                }
            });
        }
        
        // Enhanced smooth scroll for navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Update active link
                    navLinks.forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                }
                
                // Close mobile menu
                closeMobileMenu();
            });
        });
        
        // Active section highlighting on scroll
        window.addEventListener('scroll', throttle(updateActiveNavLink, 100));
        
    } catch (error) {
        console.error('Navigation initialization error:', error);
    }
}

function toggleMobileMenu(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }
}

function closeMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function updateActiveNavLink() {
    try {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    } catch (error) {
        console.error('Update active nav link error:', error);
    }
}

// Enhanced Scroll Animations
function initializeScrollAnimations() {
    try {
        const animatedElements = document.querySelectorAll('.timeline-item, .detail-card, .gallery-item');
        
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        animatedElements.forEach(el => {
            observer.observe(el);
        });
    } catch (error) {
        console.error('Scroll animations error:', error);
    }
}

// Enhanced Confetti Animation
function triggerConfetti() {
    try {
        const confettiContainer = document.getElementById('confettiContainer');
        if (!confettiContainer) return;
        
        const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C'];
        
        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                createConfettiPiece(confettiContainer, colors);
            }, i * 20);
        }
        
        // Clean up confetti after animation
        setTimeout(() => {
            confettiContainer.innerHTML = '';
        }, 5000);
    } catch (error) {
        console.error('Confetti error:', error);
    }
}

function createConfettiPiece(container, colors) {
    try {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const randomSize = Math.random() * 8 + 6;
        
        confetti.style.backgroundColor = randomColor;
        confetti.style.width = randomSize + 'px';
        confetti.style.height = randomSize + 'px';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 1 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 3) + 's';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        container.appendChild(confetti);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 5000);
    } catch (error) {
        console.error('Create confetti piece error:', error);
    }
}

// Heart Animation Enhancement
function triggerHeartAnimation() {
    try {
        const heartsContainer = document.querySelector('.floating-hearts');
        if (!heartsContainer) return;
        
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'heart';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
                heart.style.opacity = '0.8';
                heart.style.transform = `rotate(45deg) scale(${0.8 + Math.random() * 0.4})`;
                
                heartsContainer.appendChild(heart);
                
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 4000);
            }, i * 150);
        }
    } catch (error) {
        console.error('Heart animation error:', error);
    }
}

// Enhanced Social Share Functions
function shareOnFacebook() {
    try {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent('Join us in celebrating Alex & Sarah\'s wedding!');
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, '_blank', 'width=600,height=400');
        showNotification('Opening Facebook share...', 'info');
    } catch (error) {
        console.error('Facebook share error:', error);
        showNotification('Unable to open Facebook share', 'error');
    }
}

function shareOnTwitter() {
    try {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent('Join us in celebrating Alex & Sarah\'s wedding! 💕');
        window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'width=600,height=400');
        showNotification('Opening Twitter share...', 'info');
    } catch (error) {
        console.error('Twitter share error:', error);
        showNotification('Unable to open Twitter share', 'error');
    }
}

function shareOnWhatsApp() {
    try {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(`Join us in celebrating Alex & Sarah's wedding! 💕 ${window.location.href}`);
        window.open(`https://wa.me/?text=${text}`, '_blank');
        showNotification('Opening WhatsApp share...', 'info');
    } catch (error) {
        console.error('WhatsApp share error:', error);
        showNotification('Unable to open WhatsApp share', 'error');
    }
}

function copyLink() {
    try {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(window.location.href).then(() => {
                showNotification('Wedding link copied to clipboard! 📋', 'success');
            }).catch(() => {
                fallbackCopyToClipboard(window.location.href);
            });
        } else {
            fallbackCopyToClipboard(window.location.href);
        }
    } catch (error) {
        console.error('Copy link error:', error);
        showNotification('Unable to copy link', 'error');
    }
}

function fallbackCopyToClipboard(text) {
    try {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (successful) {
            showNotification('Wedding link copied to clipboard! 📋', 'success');
        } else {
            showNotification('Please manually copy the URL from your address bar', 'info');
        }
    } catch (error) {
        console.error('Fallback copy error:', error);
        showNotification('Please manually copy the URL from your address bar', 'info');
    }
}

// Enhanced Notification System
function showNotification(message, type = 'info') {
    try {
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        
        const colors = {
            success: '#10B981',
            error: '#EF4444',
            warning: '#F59E0B',
            info: '#3B82F6'
        };
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--color-surface);
            color: var(--color-text);
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: var(--card-shadow);
            z-index: 3500;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 350px;
            border-left: 4px solid ${colors[type] || colors.info};
            font-weight: 500;
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }
        }, 4000);
    } catch (error) {
        console.error('Show notification error:', error);
    }
}

// Keyboard Shortcuts
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Close modals with escape key
        if (e.key === 'Escape') {
            closeTourModal();
            closeLightbox();
            return;
        }
        
        // Only if no modifiers are pressed and not in an input
        if (e.ctrlKey || e.altKey || e.metaKey) return;
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
        
        // Handle lightbox navigation
        const lightbox = document.getElementById('lightbox');
        if (lightbox && !lightbox.classList.contains('hidden')) {
            switch(e.key) {
                case 'ArrowLeft':
                    previousImage();
                    e.preventDefault();
                    break;
                case 'ArrowRight':
                    nextImage();
                    e.preventDefault();
                    break;
            }
            return;
        }
        
        // Other shortcuts
        switch(e.key) {
            case 'c':
                triggerConfetti();
                e.preventDefault();
                break;
            case 'h':
                triggerHeartAnimation();
                e.preventDefault();
                break;
            case 'm':
                toggleMusic();
                e.preventDefault();
                break;
        }
    });
}

// Touch Gestures for Mobile
function initializeTouchGestures() {
    let touchStartX = 0;
    let touchEndX = 0;
    let touchStartY = 0;
    let touchEndY = 0;

    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    });

    document.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipeGesture();
    });

    function handleSwipeGesture() {
        const lightbox = document.getElementById('lightbox');
        if (lightbox && !lightbox.classList.contains('hidden')) {
            const swipeThreshold = 50;
            const swipeLength = touchEndX - touchStartX;
            const swipeHeight = touchEndY - touchStartY;
            
            if (Math.abs(swipeLength) > Math.abs(swipeHeight) && Math.abs(swipeLength) > swipeThreshold) {
                if (swipeLength > 0) {
                    previousImage();
                } else {
                    nextImage();
                }
            }
        }
    }
}

// Error Handling Setup
function setupErrorHandling() {
    window.addEventListener('error', function(e) {
        console.error('Global error:', e.error);
        showNotification('Something went wrong. Please refresh the page if issues persist.', 'error');
    });
    
    window.addEventListener('unhandledrejection', function(e) {
        console.error('Unhandled promise rejection:', e.reason);
    });
}

// Utility Functions
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Enhanced navbar scroll effect
window.addEventListener('scroll', throttle(function() {
    try {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.backdropFilter = 'blur(20px)';
                navbar.style.borderBottom = '1px solid rgba(0,0,0,0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
                navbar.style.borderBottom = '1px solid var(--color-border)';
            }
        }
    } catch (error) {
        console.error('Navbar scroll effect error:', error);
    }
}, 10));

console.log('Wedding Bliss - All features loaded! 🎉💕');
console.log('Keyboard shortcuts: C (confetti), H (hearts), M (music toggle), ESC (close modals)');

// Add click outside to close modals
document.addEventListener('click', function(e) {
    const tourModal = document.getElementById('tourModal');
    const lightbox = document.getElementById('lightbox');
    
    if (tourModal && !tourModal.classList.contains('hidden')) {
        if (e.target === tourModal || e.target.classList.contains('modal-overlay')) {
            closeTourModal();
        }
    }
    
    if (lightbox && !lightbox.classList.contains('hidden')) {
        if (e.target === lightbox || e.target.classList.contains('modal-overlay')) {
            closeLightbox();
        }
    }
});

// Clean up intervals on page unload
window.addEventListener('beforeunload', function() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
    }
});