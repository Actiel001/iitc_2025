document.addEventListener('DOMContentLoaded', function() {
    showLoading();
    
    const detailTitle = document.getElementById('detailTitle');
    const detailOrigin = document.getElementById('detailOrigin');
    const detailDescription = document.getElementById('detailDescription');
    const youtubePlayer = document.getElementById('youtubePlayer');
    const videoPlaceholder = document.getElementById('videoPlaceholder');
    const categoryBadge = document.getElementById('categoryBadge');
    const categoryName = document.getElementById('categoryName');
    const breadcrumbTitle = document.getElementById('breadcrumbTitle');

    const budayaData = JSON.parse(localStorage.getItem('selectedBudaya'));

    if (budayaData) {
        detailTitle.textContent = budayaData.title;
        detailOrigin.innerHTML = `<i class="fas fa-map-marker-alt"></i><span>${budayaData.origin}</span>`;
        detailDescription.textContent = budayaData.description;
        categoryName.textContent = budayaData.category || 'Budaya';
        breadcrumbTitle.textContent = budayaData.title;
        
        document.title = `${budayaData.title} - Detail Budaya Nusantara`;
        
        const categoryIcons = {
            'Tari Tradisional': 'music',
            'Musik Nusantara': 'guitar',
            'Wayang': 'user-friends',
            'Seni Pertunjukan': 'theater-masks',
            'Kuliner Daerah': 'utensils',
            'Arsitektur Tradisional': 'home',
            'Kerajinan Tangan': 'hands',
            'Ritual & Upacara': 'fire',
            'Pakaian Tradisional': 'tshirt',
            'Senjata Tradisional': 'sword'
        };
        
        const iconClass = categoryIcons[budayaData.category] || 'star';
        categoryBadge.innerHTML = `<i class="fas fa-${iconClass}"></i><span>${budayaData.category || 'Budaya'}</span>`;
        
        hideLoading();
        
        setTimeout(() => {
            loadYouTubeVideo(budayaData);
        }, 1000);
        
    } else {
        hideLoading();
        detailTitle.textContent = 'Data Budaya Tidak Ditemukan';
        detailOrigin.innerHTML = '<i class="fas fa-exclamation-triangle"></i><span>Tidak diketahui</span>';
        detailDescription.textContent = 'Silakan kembali ke halaman utama untuk memilih budaya yang ingin Anda lihat.';
        categoryName.textContent = 'Error';
        breadcrumbTitle.textContent = 'Error';
        
        document.querySelector('.video-section').style.display = 'none';
    }
});

function loadYouTubeVideo(budayaData) {
    const youtubePlayer = document.getElementById('youtubePlayer');
    const videoPlaceholder = document.getElementById('videoPlaceholder');
    
    const customVideoUrls = JSON.parse(localStorage.getItem('customVideoUrls')) || {};
    const videoKey = `${budayaData.title}_${budayaData.origin}`;
    
    let videoId = null;
    
    if (customVideoUrls[videoKey]) {
        videoId = extractYouTubeId(customVideoUrls[videoKey]);
    } else {
        videoId = getDefaultVideoId(budayaData);
    }
    
    if (videoId) {
        youtubePlayer.src = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&showinfo=0&autoplay=0`;
        
        setTimeout(() => {
            videoPlaceholder.style.display = 'none';
            youtubePlayer.style.display = 'block';
        }, 500);
    } else {
        videoPlaceholder.innerHTML = `
            <div class="placeholder-content">
                <i class="fas fa-video-slash"></i>
                <h3>Video Belum Tersedia</h3>
                <p>Video untuk ${budayaData.title} akan segera ditambahkan</p>
                <small style="opacity: 0.7; margin-top: 1rem; display: block;">Admin dapat menambahkan URL YouTube melalui panel admin</small>
            </div>
        `;
    }
}

function getDefaultVideoId(budayaData) {
    const specificVideos = {
        'Tari Kecak': '2I5krxbnrA4', 
        'Tari Saman': 'SG-Aw5_v8BQ',
        'Ratoh Jaroe': 'SG-Aw5_v8BQ', 
        'Tortor Somba-somba': 'PcGoiNzAcxs',
        'Zapin Deli': 'kJQP7kiw5Fk',
        'Tari Landek': 'YQHsXMglC9A'
    };
    
    if (specificVideos[budayaData.title]) {
        return specificVideos[budayaData.title];
    }
    
    const categoryVideos = {
        'Tari Tradisional': [
            '2I5krxbnrA4', // Tari Kecak
            'SG-Aw5_v8BQ', // Tari Saman
            'PcGoiNzAcxs'  // trd
        ],
        'Musik Nusantara': [
            'kJQP7kiw5Fk',
            'BxV14h0kFs0'
        ],
        'Wayang': [
            'YQHsXMglC9A'
        ],
        'Seni Pertunjukan': [
            'PcGoiNzAcxs',
            '2I5krxbnrA4'
        ],
        'Kuliner Daerah': [
            'BxV14h0kFs0'
        ],
        'default': [
            '2I5krxbnrA4' 
        ]
    };
    
    const categoryVideoList = categoryVideos[budayaData.category] || categoryVideos['default'];
    return categoryVideoList[Math.floor(Math.random() * categoryVideoList.length)];
}

function extractYouTubeId(url) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}

function shareContent() {
    const budayaData = JSON.parse(localStorage.getItem('selectedBudaya'));
    
    if (navigator.share && budayaData) {
        navigator.share({
            title: `${budayaData.title} - Budaya Nusantara`,
            text: `Pelajari tentang ${budayaData.title} dari ${budayaData.origin}`,
            url: window.location.href
        }).catch(console.error);
    } else {
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Link telah disalin ke clipboard!', 'success');
        }).catch(() => {
            const textArea = document.createElement('textarea');
            textArea.value = url;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showNotification('Link telah disalin ke clipboard!', 'success');
        });
    }
}

function toggleFavorite() {
    const favoriteBtn = document.querySelector('.action-btn.secondary');
    const budayaData = JSON.parse(localStorage.getItem('selectedBudaya'));
    
    if (!budayaData) return;
    
    let favorites = JSON.parse(localStorage.getItem('favoriteBudaya')) || [];
    
    const existingIndex = favorites.findIndex(fav => 
        fav.title === budayaData.title && fav.origin === budayaData.origin
    );
    
    if (existingIndex > -1) {
        favorites.splice(existingIndex, 1);
        favoriteBtn.classList.remove('active');
        favoriteBtn.innerHTML = '<i class="fas fa-heart"></i><span>Simpan</span>';
        showNotification('Dihapus dari favorit', 'info');
    } else {
        favorites.push(budayaData);
        favoriteBtn.classList.add('active');
        favoriteBtn.innerHTML = '<i class="fas fa-heart"></i><span>Tersimpan</span>';
        showNotification('Ditambahkan ke favorit', 'success');
    }
    
    localStorage.setItem('favoriteBudaya', JSON.stringify(favorites));
}

function showNotification(message, type = 'info') {
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const colors = {
        success: '#10b981',
        info: '#2563eb',
        warning: '#f59e0b',
        error: '#ef4444'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.75rem;
        box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
        z-index: 10000;
        font-weight: 500;
        font-size: 0.875rem;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        backdrop-filter: blur(8px);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function showLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        loadingOverlay.classList.add('show');
    }
}

function hideLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        loadingOverlay.classList.remove('show');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const budayaData = JSON.parse(localStorage.getItem('selectedBudaya'));
        const favoriteBtn = document.querySelector('.action-btn.secondary');
        
        if (budayaData && favoriteBtn) {
            const favorites = JSON.parse(localStorage.getItem('favoriteBudaya')) || [];
            const isFavorited = favorites.some(fav => 
                fav.title === budayaData.title && fav.origin === budayaData.origin
            );
            
            if (isFavorited) {
                favoriteBtn.classList.add('active');
                favoriteBtn.innerHTML = '<i class="fas fa-heart"></i><span>Tersimpan</span>';
            }
        }
    }, 100);
});

function addCustomVideoUrl(title, origin, youtubeUrl) {
    const customVideoUrls = JSON.parse(localStorage.getItem('customVideoUrls')) || {};
    const videoKey = `${title}_${origin}`;
    customVideoUrls[videoKey] = youtubeUrl;
    localStorage.setItem('customVideoUrls', JSON.stringify(customVideoUrls));
    console.log(`Video URL added for ${title} from ${origin}`);
}

function listCulturesNeedingVideos() {
    const budayaData = JSON.parse(localStorage.getItem('budayaData')) || [];
    const customVideoUrls = JSON.parse(localStorage.getItem('customVideoUrls')) || {};
    
    const culturesNeedingVideos = budayaData.filter(culture => {
        const videoKey = `${culture.title}_${culture.origin}`;
        return !customVideoUrls[videoKey] && !getDefaultVideoId(culture);
    });
    
    console.log('Cultures needing video URLs:', culturesNeedingVideos);
    return culturesNeedingVideos;
}

