// Tailwind script
        tailwind.config = { content: [] }

        // Mobile menu
        function toggleMobileMenu() {
            document.getElementById('mobile-menu').classList.toggle('hidden')
        }

        // Contact form
        document.getElementById('contact-form').addEventListener('submit', function (e) {
            e.preventDefault()
            alert('✅ Thank you! Your message has been sent to Sheger Café (demo).')
            this.reset()
        })