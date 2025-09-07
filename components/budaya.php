<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kamus Budaya Indonesia</title>
    <link rel="stylesheet" href="css/budaya.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <?php
    include 'data/databudaya.php';
    function getCategoryIcon($category) {
        $icons = [
            'Tari Tradisional' => 'music',
            'Musik Nusantara' => 'guitar',
            'Wayang' => 'user',
            'Seni Pertunjukan' => 'theater-masks',
            'Kuliner Daerah' => 'utensils',
            'Arsitektur Tradisional' => 'home',
            'Kerajinan Tangan' => 'harnds',
            'Ritual & Upacara' => 'fire',
            'Pakaian Tradisional' => 'tshirt',
            'Senjata Tradisional' => 'sword'
        ];
        return $icons[$category] ?? 'star';
    }
    ?>

    <div class="budaya-container">
        <div class="budaya-header">
            <h2>Kamus Budaya Indonesia</h2>
            <p>Jelajahi kekayaan budaya nusantara dari berbagai daerah di Indonesia</p>
        </div>

        <div class="budaya-search">
            <i class="fas fa-search search-icon"></i>
            <input type="text" id="searchBudaya" placeholder="Cari budaya Indonesia...">
        </div>

        <!-- Kategori Tab -->
        <div class="category-tabs" id="categoryTabs">
            <div class="tab active" data-category="all">Semua</div>
            <?php foreach(array_keys($budayas) as $category): ?>
                <div class="tab" data-category="<?= strtolower(str_replace(' ', '-', $category)) ?>">
                    <i class="fas fa-<?= getCategoryIcon($category) ?>"></i>
                    <?= $category ?>
                </div>
            <?php endforeach; ?>
        </div>

        <div class="horizontal-scroll-container">
            <?php foreach($budayas as $category => $items): ?>
            <section class="category-section" data-category="<?= strtolower(str_replace(' ', '-', $category)) ?>">
                <div class="section-header">
                    <h3>
                        <i class="fas fa-<?= getCategoryIcon($category) ?>"></i>
                        <?= $category ?>
                        <span class="item-count"><?= count($items) ?> budaya</span>
                    </h3>
                    <a href="components/detail_budaya.php" class="see-all">Lihat Semua</a>
                </div>
                
                <div class="scroll-wrapper">
                    <button class="scroll-nav left" data-direction="left">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <div class="horizontal-scroll">
                        <?php foreach($items as $budaya): ?>
                        <div class="budaya-card" style="--card-color: <?= $budaya['color'] ?>" 
                             data-search="<?= strtolower($budaya['title'].' '.strtolower($budaya['origin'])) ?>"
                             onclick="openDetailBudaya('<?= addslashes($budaya['title']) ?>', '<?= addslashes($budaya['origin']) ?>', '<?= addslashes($budaya['description']) ?>', '<?= $category ?>')">
                            <div class="card-image-container">
                                <img src="<?= $budaya['image'] ?>" alt="<?= $budaya['title'] ?>" class="budaya-card-image">
                                <div class="card-overlay"></div>
                                <div class="card-badge"><?= $category ?></div>
                            </div>
                            <div class="budaya-card-content">
                                <span class="budaya-card-origin"><?= $budaya['origin'] ?></span>
                                <h3 class="budaya-card-title"><?= $budaya['title'] ?></h3>
                                <p class="budaya-card-description"><?= $budaya['description'] ?></p>
                                <a href="#" class="budaya-card-more" onclick="event.stopPropagation();">Selengkapnya <i class="fas fa-arrow-right"></i></a>
                                
                                <div class="card-detail-content">
                                    <div class="detail-title"><?= $budaya['title'] ?></div>
                                    <div class="detail-origin"><?= $budaya['origin'] ?></div>
                                    <div class="detail-description"><?= $budaya['description'] ?></div>
                                </div>
                            </div>
                        </div>
                        <?php endforeach; ?>
                    </div>
                    <button class="scroll-nav right" data-direction="right">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
            </section>
            <?php endforeach; ?>
        </div>
    </div>

    <script>
    document.addEventListener('DOMContentLoaded', function() {
        const tabs = document.querySelectorAll('.tab');
        const categorySections = document.querySelectorAll('.category-section');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                tabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                const category = this.dataset.category;
                
                searchInput.value = '';
                isSearchActive = false;
                
                if (category === 'all') {
                    categorySections.forEach(section => {
                        section.style.display = 'block';
                    });
                    document.querySelectorAll('.budaya-card').forEach(card => {
                        card.style.display = 'flex';
                    });
                } else {
                    categorySections.forEach(section => {
                        section.style.display = section.dataset.category === category ? 'block' : 'none';
                    });
                    document.querySelectorAll('.budaya-card').forEach(card => {
                        const cardCategory = card.closest('.category-section').dataset.category;
                        card.style.display = cardCategory === category ? 'flex' : 'none';
                    });
                }
                
                updateScrollNavigation();
            });
        });
        
        const searchInput = document.getElementById('searchBudaya');
        let isSearchActive = false;
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            const activeCategory = document.querySelector('.tab.active').dataset.category;
            
            if (searchTerm === '') {
                isSearchActive = false;
                document.querySelectorAll('.budaya-card').forEach(card => {
                    const cardCategory = card.closest('.category-section').dataset.category;
                    const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;
                    card.style.display = matchesCategory ? 'flex' : 'none';
                });
                
                document.querySelectorAll('.category-section').forEach(section => {
                    const sectionCategory = section.dataset.category;
                    const matchesCategory = activeCategory === 'all' || sectionCategory === activeCategory;
                    section.style.display = matchesCategory ? 'block' : 'none';
                });
            } else {
                isSearchActive = true;
                
                document.querySelectorAll('.budaya-card').forEach(card => {
                    const title = card.querySelector('.budaya-card-title').textContent.toLowerCase();
                    const origin = card.querySelector('.budaya-card-origin').textContent.toLowerCase();
                    const description = card.querySelector('.budaya-card-description').textContent.toLowerCase();
                    const category = card.querySelector('.card-badge').textContent.toLowerCase();
                    
                    const searchText = `${title} ${origin} ${description} ${category}`;
                    
                    const exactMatch = searchText.includes(searchTerm);
                    const wordMatch = searchTerm.split(' ').some(word => 
                        word.length > 2 && searchText.includes(word)
                    );
                    const titleMatch = title.includes(searchTerm);
                    const partialTitleMatch = searchTerm.split(' ').some(word => 
                        word.length > 2 && title.includes(word)
                    );
                    
                    const isWayangSearch = searchTerm.includes('wayang');
                    const isWayangCard = title.includes('wayang');
                    
                    const matchesSearch = exactMatch || wordMatch || titleMatch || partialTitleMatch || 
                                        (isWayangSearch && isWayangCard);
                    
                    card.style.display = matchesSearch ? 'flex' : 'none';
                });
                
                document.querySelectorAll('.category-section').forEach(section => {
                    const visibleCards = section.querySelectorAll('.budaya-card[style*="flex"]');
                    section.style.display = visibleCards.length > 0 ? 'block' : 'none';
                });
            }
            
            updateScrollNavigation();
        });
        
        const scrollContainers = document.querySelectorAll('.horizontal-scroll');
        
        scrollContainers.forEach(container => {
            let isDown = false;
            let startX;
            let scrollLeft;
            
            container.addEventListener('mousedown', (e) => {
                isDown = true;
                startX = e.pageX - container.offsetLeft;
                scrollLeft = container.scrollLeft;
                container.style.cursor = 'grabbing';
            });
            
            container.addEventListener('mouseleave', () => {
                isDown = false;
                container.style.cursor = 'grab';
            });
            
            container.addEventListener('mouseup', () => {
                isDown = false;
                container.style.cursor = 'grab';
            });
            
            container.addEventListener('mousemove', (e) => {
                if(!isDown) return;
                e.preventDefault();
                const x = e.pageX - container.offsetLeft;
                const walk = (x - startX) * 2; 
                container.scrollLeft = scrollLeft - walk;
            });
            
            container.addEventListener('scroll', () => {
                updateScrollButtons(container);
            });
        });
        
        const scrollNavButtons = document.querySelectorAll('.scroll-nav');
        
        scrollNavButtons.forEach(button => {
            button.addEventListener('click', function() {
                const direction = this.dataset.direction;
                const scrollContainer = this.parentElement.querySelector('.horizontal-scroll');
                const cardWidth = 340; 
                const scrollAmount = cardWidth * 2; 
                
                if (direction === 'left') {
                    scrollContainer.scrollBy({
                        left: -scrollAmount,
                        behavior: 'smooth'
                    });
                } else {
                    scrollContainer.scrollBy({
                        left: scrollAmount,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        function updateScrollButtons(container) {
            const wrapper = container.parentElement;
            const leftButton = wrapper.querySelector('.scroll-nav.left');
            const rightButton = wrapper.querySelector('.scroll-nav.right');
            
            const isScrollable = container.scrollWidth > container.clientWidth;
            const isAtStart = container.scrollLeft <= 0;
            const isAtEnd = container.scrollLeft >= container.scrollWidth - container.clientWidth - 1;
            
            if (isScrollable) {
                leftButton.classList.toggle('visible', !isAtStart);
                rightButton.classList.toggle('visible', !isAtEnd);
            } else {
                leftButton.classList.remove('visible');
                rightButton.classList.remove('visible');
            }
        }
        
        function updateScrollNavigation() {
            setTimeout(() => {
                scrollContainers.forEach(container => {
                    updateScrollButtons(container);
                });
            }, 100);
        }
        
        updateScrollNavigation();
        
        window.addEventListener('resize', updateScrollNavigation);
    });
    </script>
</body>
</html>
    
    <script>
    function openDetailBudaya(title, origin, description, category) {
        // Store data in localStorage
        const budayaData = {
            title: title,
            origin: origin,
            description: description,
            category: category
        };
        localStorage.setItem('selectedBudaya', JSON.stringify(budayaData));
        
        // Navigate to detail page
        window.location.href = 'components/detail_budaya.php';
    }
    </script>

