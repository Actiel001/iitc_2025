<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Budaya Nusantara - Jelajahi Kekayaan Indonesia</title>
    <link rel="stylesheet" href="css/style.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
    <nav class="navbar">
        <div class="nav-container">
            <div class="nav-logo">
                <img src="logo.png" alt="Logo" class="logo-img">
                <span class="logo-text">Budaya Nusantara</span>
            </div>
            <ul class="nav-menu">
                <li class="nav-item">
                    <a href="#beranda" class="nav-link">BERANDA</a>
                </li>
                <li class="nav-item">
                    <a href="#budaya" class="nav-link">BUDAYA</a>
                </li>
                <li class="nav-item">
                    <a href="#kalender-budaya" class="nav-link">KALENDER BUDAYA</a>
                </li>
                <li class="nav-item">
                    <a href="#tentang" class="nav-link">TENTANG</a>
                </li>
                <li class="nav-item">
                    <button id="theme-toggle" class="theme-toggle">
                        <i class="fas fa-sun" id="theme-icon"></i>
                    </button>
                </li>
            </ul>
            <div class="hamburger">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </div>
        </div>
    </nav>

    <section class="hero-section" id="beranda">
        <div class="hero-container">
            <div class="search-container"> 
            </div>

            <div class="map-section">
                <iframe src="components/peta.php" class="map-iframe" frameborder="0"></iframe>
            </div>
        </div>
        <div class="stats-box">
            <div class="stat-item">
                <span class="stat-number" data-target="38">0</span>
                <span class="stat-label">Provinsi</span>
            </div>
            <div class="stat-item">
                <span class="stat-number" data-target="1340">0</span>
                <span class="stat-label">Suku Bangsa</span>
            </div>
            <div class="stat-item">
                <span class="stat-number" data-target="718">0</span>
                <span class="stat-label">Bahasa Daerah</span>
            </div>
        </div>
                <div class="scroll-indicator">
        <i class="fas fa-chevron-down"></i>
    </div>
    </section>



<section class="budayas fade-in" id="budaya">
    <div class="budaya-scroll">


        <div class="budaya-cards" id="budayaCardsContainer">
            <?php include 'components/budaya.php'; ?>
        </div>
    </div>
</section>

<section>
            <div class="kalender-budaya" id="kalender-budaya">
            <?php include 'components/kalender.php'; ?>
        </div>
</section>

<section>
            <div class="tentang" id="tentang">
            <?php include 'components/tentang.php'; ?>
        </div>
</section>

<section>
            <div class="footer" id="footer">
            <?php include 'components/footer.php'; ?>
        </div>
</section>

<script src="js/main.js" defer></script>
</body>
</html>

