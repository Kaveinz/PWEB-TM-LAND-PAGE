document.addEventListener('DOMContentLoaded', () => {

    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.nav-link-mobile');
    
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('#nav-menu a.nav-link');


    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    const toggleMenu = () => {
        mobileMenu.classList.toggle('hidden');
        const icon = menuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    };

    menuBtn.addEventListener('click', toggleMenu);
 
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.6 };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetId = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active-link');
                });
                const activeLink = document.querySelector(`#nav-menu a[href="#${targetId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active-link');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

   
    async function loadMenu() {
        const menuList = document.getElementById('menu-list');
      
        if (!menuList) return;

        try {
            const response = await fetch('backend/api.php?entity=menu');
            const menuItems = await response.json();

            menuList.innerHTML = ''; 

            if (menuItems.length === 0) {
                 menuList.innerHTML = `<p class="text-gray-400 col-span-full">Menu akan segera hadir!</p>`;
                 return;
            }

            menuItems.forEach(item => {
                const menuItemHTML = `
                    <div class="bg-gray-800 text-white rounded-lg overflow-hidden shadow-lg flex flex-col">
                        <img src="${item.gambar_url || 'https://source.unsplash.com/400x300/?spicy-food'}" alt="${item.nama_menu}" class="w-full h-56 object-cover">
                        <div class="p-6 flex flex-col flex-grow">
                            <h3 class="text-xl font-bold font-montserrat mb-2">${item.nama_menu}</h3>
                            <p class="text-gray-400 mb-4 flex-grow">${item.deskripsi}</p>
                            <p class="text-2xl font-bold text-red-500 mt-auto">Rp ${Number(item.harga).toLocaleString('id-ID')}</p>
                        </div>
                    </div>
                `;
                menuList.innerHTML += menuItemHTML;
            });
        } catch(e) {
             console.error('Gagal memuat menu:', e);
             menuList.innerHTML = `<p class="text-red-500 col-span-full">Maaf, terjadi kesalahan saat memuat menu.</p>`;
        }
    }

    
    async function loadTestimonials() {
        const testimoniList = document.getElementById('testimoni-list');
        
        if (!testimoniList) return;

        try {
            const response = await fetch('backend/api.php?entity=testimoni&status=Disetujui');
            const testimonials = await response.json();

            testimoniList.innerHTML = ''; 

            if (testimonials.length === 0) {
                testimoniList.innerHTML = `<p class="text-gray-500 col-span-full">Jadilah yang pertama memberikan testimoni!</p>`;
                return;
            }

            testimonials.forEach(t => {
                const testimonialHTML = `
                    <div class="bg-white p-8 rounded-lg shadow-md text-left">
                        <p class="text-gray-600 mb-4">"${t.isi_testimoni}"</p>
                        <p class="font-bold text-right">- ${t.nama_pengirim}</p>
                    </div>
                `;
                testimoniList.innerHTML += testimonialHTML;
            });
        } catch (e) {
            console.error('Gagal memuat testimoni:', e);
            testimoniList.innerHTML = `<p class="text-red-500 col-span-full">Maaf, terjadi kesalahan saat memuat testimoni.</p>`;
        }
    }

    loadMenu();
    loadTestimonials();

});