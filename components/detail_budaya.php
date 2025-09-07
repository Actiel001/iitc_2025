<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Detail Budaya - Budaya Nusantara</title>
    <link rel="stylesheet" href="../css/detail_budaya.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <div class="detail-container">
            <div class="detail-header">
            <a href="../index.php" class="back-button">
                <i class="fas fa-arrow-left"></i> 
                <span>Kembali ke Beranda</span>
            </a>
            <div class="breadcrumb">
                <span>Beranda</span> 
                <i class="fas fa-chevron-right"></i> 
                <span>Budaya</span> 
                <i class="fas fa-chevron-right"></i> 
                <span id="breadcrumbTitle">Detail</span>
            </div>
        </div>
        
          <div class="detail-content">
                  <div class="hero-section">
                <div class="category-badge" id="categoryBadge">
                    <i class="fas fa-star"></i>
                    <span id="categoryName">Budaya</span>
                </div>
                <h1 id="detailTitle">Memuat...</h1>
                <p class="detail-origin" id="detailOrigin">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Memuat...</span>
                </p>
            </div>
            
                   <div class="video-section">
                <div class="section-header">
                    <h2><i class="fas fa-play-circle"></i> Video Penjelasan</h2>
                    <p>Tonton video untuk memahami lebih dalam tentang budaya ini</p>
                </div>
                <div class="video-container">
                    <div class="video-placeholder" id="videoPlaceholder">
                        <div class="placeholder-content">
                            <i class="fas fa-video"></i>
                            <h3>Video akan dimuat...</h3>
                            <p>Sedang mempersiapkan konten video untuk Anda</p>
                        </div>
                    </div>
                    <iframe id="youtubePlayer" 
                            width="100%" 
                            height="100%" 
                            src="" 
                            frameborder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                            allowfullscreen
                            style="display: none;">
                    </iframe>
                </div>
            </div>
            
            
            <div class="description-section">
                <div class="section-header">
                    <h2><i class="fas fa-book-open"></i> Deskripsi Lengkap</h2>
                </div>
                <div class="description-content">
                    <div class="description-text">
                        <p id="detailDescription">Memuat deskripsi...</p>
                    </div>
                </div>
            </div>
            
                       <div class="info-section">
                <div class="section-header">
                    <h2><i class="fas fa-info-circle"></i> Informasi Tambahan</h2>
                </div>
                <div class="info-grid">
                    <div class="info-card">
                        <div class="info-icon">
                            <i class="fas fa-history"></i>
                        </div>
                        <div class="info-content">
                            <h3>Sejarah & Asal Usul</h3>
                            <p>Budaya ini memiliki sejarah panjang yang telah diwariskan turun-temurun oleh masyarakat setempat dengan penuh dedikasi dan kearifan lokal.</p>
                        </div>
                    </div>
                    <div class="info-card">
                        <div class="info-icon">
                            <i class="fas fa-users"></i>
                        </div>
                        <div class="info-content">
                            <h3>Masyarakat Pemilik</h3>
                            <p>Dilestarikan oleh komunitas lokal yang menjaga tradisi dengan penuh tanggung jawab dan kebanggaan akan warisan budaya.</p>
                        </div>
                    </div>
                    <div class="info-card">
                        <div class="info-icon">
                            <i class="fas fa-heart"></i>
                        </div>
                        <div class="info-content">
                            <h3>Makna & Filosofi</h3>
                            <p>Mengandung nilai-nilai luhur dan filosofi kehidupan yang mencerminkan kearifan dan pandangan hidup masyarakat Indonesia.</p>
                        </div>
                    </div>
                </div>
            </div>
            
                    <div class="action-section">
                <button class="action-btn primary" onclick="shareContent()">
                    <i class="fas fa-share-alt"></i>
                    <span>Bagikan</span>
                </button>
                <button class="action-btn secondary" onclick="toggleFavorite()">
                    <i class="fas fa-heart"></i>
                    <span>Simpan</span>
                </button>
            </div>
        </div>
    </div>

     <div class="loading-overlay" id="loadingOverlay">
        <div class="loading-spinner">
            <div class="spinner"></div>
            <p>Memuat konten...</p>
        </div>
    </div>

    <script src="../js/detail_budaya.js"></script>
</body>
</html>

