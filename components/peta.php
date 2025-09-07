<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Peta Interaktif Indonesia</title>
    <link rel="stylesheet" href="../css/peta.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
<link rel="preload" href="https://i.imgur.com/4uGJsa0.png" as="image">

</head>
<body>
    <div class="container">
        <main class="main-content">
            <div class="map-container">
                <div class="map-wrapper">
                    <div id="indonesia-map" class="map-svg-container">
                    </div>

                    <div class="map-controls">
                        <button id="zoom-in" class="control-btn" title="Perbesar">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button id="zoom-out" class="control-btn" title="Perkecil">
                            <i class="fas fa-minus"></i>
                        </button>
                        <button id="reset-zoom" class="control-btn" title="Reset">
                            <i class="fas fa-home"></i>
                        </button>
                    </div>
                </div>
                
                <div class="instructions">
                    <div class="instruction-item">
                        <i class="fas fa-mouse-pointer"></i>
                        <span>Klik provinsi untuk melihat detail budaya</span>
                    </div>
                    <div class="instruction-item">
                        <i class="fas fa-hand-paper"></i>
                        <span>Drag untuk menggeser peta</span>
                    </div>
                    <div class="instruction-item">
                        <i class="fas fa-search-plus"></i>
                        <span>Gunakan kontrol zoom</span>
                    </div>
                </div>
            </div>

            <div class="province-map-container" id="province-map-container">
                <div class="province-map-wrapper">
                    <img id="province-map-image" src="" alt="Peta Provinsi" style="display: none;">
                    <div class="image-overlay" id="image-overlay">
                        <div class="overlay-text">
                            <i class="fas fa-search-plus"></i>
                            <span>Ketuk untuk melihat gambar</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="image-zoom-modal" id="image-zoom-modal">
                <div class="zoom-modal-content">
                    <button class="zoom-close-btn" id="zoom-close-btn">
                        <i class="fas fa-times"></i>
                    </button>
                    <img id="zoomed-image" src="" alt="Gambar Diperbesar">
                    <div class="zoom-image-title" id="zoom-image-title">
                        Peta Provinsi
                    </div>
                </div>
            </div>

            <div class="info-panel" id="info-panel">
                <div class="info-header">
                    <h2 id="province-name">Pilih Provinsi</h2>
                    <button id="close-panel" class="close-btn">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="info-content" id="info-content">
                    <div class="welcome-message">
                        <div class="welcome-icon">
                            <i class="fas fa-map-marked-alt"></i>
                        </div>
                        <h3>Selamat Datang!</h3>
                        <p>Klik pada salah satu provinsi di peta untuk menjelajahi kekayaan budaya, makanan khas, tarian tradisional, dan rumah adat dari daerah tersebut.</p>
                        <div class="stats">
                            <div class="stat-item">
                                <span class="stat-number">38</span>
                                <span class="stat-label">Provinsi</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-number">1,340</span>
                                <span class="stat-label">Suku Bangsa</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-number">718</span>
                                <span class="stat-label">Bahasa Daerah</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <div id="loading-overlay" class="loading-overlay">
        <div class="loading-spinner">
            <div class="spinner"></div>
            <p>Memuat peta Indonesia...</p>
        </div>
    </div>

    <script src="../js/script.js"></script>
    <div id="province-tooltip" class="province-tooltip"></div>
</body>
</html>

