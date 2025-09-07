let provinceData = {};
let currentScale = 1;
let currentTranslateX = 0;
let currentTranslateY = 0;
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;
let svgElement = null;
let provinceTooltip = null;

function initializeTheme() {
    try {
        const parentTheme = window.parent.document.documentElement.getAttribute('data-theme');
        if (parentTheme) {
            document.documentElement.setAttribute('data-theme', parentTheme);
        }
    } catch (e) {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }
    
    window.addEventListener('message', function(event) {
        if (event.data.type === 'themeChange') {
            document.documentElement.setAttribute('data-theme', event.data.theme);
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    initializeTheme();
    initializeApp();
});

async function initializeApp() {
    try {
        await loadProvinceData();
        
        await loadSVGMap();
        
        provinceTooltip = document.getElementById("province-tooltip");

        setupEventListeners();
        
        hideLoadingOverlay();
        
        console.log("Application initialized successfully");
    } catch (error) {
        console.error("Error initializing application:", error);
        hideLoadingOverlay();
    }
}

async function loadProvinceData() {
    try {
        const response = await fetch("../data/province_data.json");
        if (!response.ok) {
            throw new Error("Failed to load province data");
        }
        provinceData = await response.json();
        console.log("Province data loaded:", Object.keys(provinceData).length, "provinces");
    } catch (error) {
        console.error("Error loading province data:", error);
        throw error;
    }
}

async function loadSVGMap() {
    try {
        const response = await fetch("../data/indonesia_map.svg");
        if (!response.ok) {
            throw new Error("Failed to load SVG map");
        }
        const svgText = await response.text();
        
        const mapContainer = document.getElementById("indonesia-map");
        mapContainer.innerHTML = svgText;
        
        svgElement = mapContainer.querySelector("svg");
        if (!svgElement) {
            throw new Error("SVG element not found");
        }
        
        setupSVGInteractions();
        
        console.log("SVG map loaded successfully");
    } catch (error) {
        console.error("Error loading SVG map:", error);
        throw error;
    }
}

function setupSVGInteractions() {
    if (!svgElement) return;
    
    const provinces = svgElement.querySelectorAll(".province");
    provinces.forEach(province => {
        if (province.id === "DKI_JAKARTA" || province.id === "DAERAH_ISTIMEWA_YOGYAKARTA") {
            province.classList.add("special-region");
            province.style.fill = "#ff69b4"; 
            province.style.stroke = "#c1185b";
        } else {
            province.style.fill = "#90c695";
            province.style.stroke = "#2d5016";
        }
        
        province.addEventListener("click", function(e) {
            e.stopPropagation();
            handleProvinceClick(this);
        });
        
        province.addEventListener("mouseenter", function(e) {
            if (!this.classList.contains("selected")) {
                if (this.classList.contains("special-region")) {
                    this.style.fill = "#ff1493"; 
                    this.style.stroke = "#8e0038";
                } else {
                    this.style.fill = "#7bb37f";
                    this.style.stroke = "#1a3009";
                }
            }
            showTooltip(e, this.id);
        });
        
        province.addEventListener("mouseleave", function() {
            if (!this.classList.contains("selected")) {
                if (this.classList.contains("special-region")) {
                    this.style.fill = "#ff69b4"; 
                    this.style.stroke = "#c1185b";
                } else {
                    this.style.fill = "#90c695"; 
                    this.style.stroke = "#2d5016";
                }
            }
            hideTooltip();
        });

        province.addEventListener("mousemove", function(e) {
            updateTooltipPosition(e);
        });
    });
    
    setupDragFunctionality();
    
    console.log("SVG interactions setup complete. Found", provinces.length, "provinces");
}

function showTooltip(e, provinceId) {
    if (!provinceTooltip || !provinceData[provinceId]) return;
    provinceTooltip.textContent = provinceData[provinceId].name;
    provinceTooltip.classList.add("visible");
    updateTooltipPosition(e);
}

function hideTooltip() {
    if (provinceTooltip) {
        provinceTooltip.classList.remove("visible");
    }
}

function updateTooltipPosition(e) {
    if (!provinceTooltip) return;
    const x = e.clientX + 10;
    const y = e.clientY + 10;
    provinceTooltip.style.left = `${x}px`;
    provinceTooltip.style.top = `${y}px`;
}

function setupDragFunctionality() {
    const mapContainer = document.getElementById("indonesia-map");
    
    mapContainer.addEventListener("mousedown", startDrag);
    mapContainer.addEventListener("mousemove", drag);
    mapContainer.addEventListener("mouseup", endDrag);
    mapContainer.addEventListener("mouseleave", endDrag);
    
    mapContainer.addEventListener("touchstart", handleTouchStart);
    mapContainer.addEventListener("touchmove", handleTouchMove);
    mapContainer.addEventListener("touchend", endDrag);
}

function startDrag(e) {
    isDragging = true;
    dragStartX = e.clientX - currentTranslateX;
    dragStartY = e.clientY - currentTranslateY;
    document.getElementById("indonesia-map").style.cursor = "grabbing";
}

function drag(e) {
    if (!isDragging) return;
    
    e.preventDefault();
    currentTranslateX = e.clientX - dragStartX;
    currentTranslateY = e.clientY - dragStartY;
    
    updateSVGTransform();
}

function endDrag() {
    isDragging = false;
    document.getElementById("indonesia-map").style.cursor = "grab";
}

function handleTouchStart(e) {
    if (e.touches.length === 1) {
        const touch = e.touches[0];
        isDragging = true;
        dragStartX = touch.clientX - currentTranslateX;
        dragStartY = touch.clientY - currentTranslateY;
    }
}

function handleTouchMove(e) {
    if (!isDragging || e.touches.length !== 1) return;
    
    e.preventDefault();
    const touch = e.touches[0];
    currentTranslateX = touch.clientX - dragStartX;
    currentTranslateY = touch.clientY - dragStartY;
    
    updateSVGTransform();
}

function updateSVGTransform() {
    if (!svgElement) return;
    
    const transform = `translate(${currentTranslateX}px, ${currentTranslateY}px) scale(${currentScale})`;
    svgElement.style.transform = transform;
}

function handleProvinceClick(provinceElement) {
    const allProvinces = svgElement.querySelectorAll(".province");
    allProvinces.forEach(p => {
        p.classList.remove("selected");
        if (p.classList.contains("special-region")) {
            p.style.fill = "#ff69b4";
            p.style.stroke = "#c1185b";
        } else {
            p.style.fill = "#90c695"; 
            p.style.stroke = "#2d5016";
        }
    });
    
    provinceElement.classList.add("selected");
    if (provinceElement.classList.contains("special-region")) {
        provinceElement.style.fill = "#e91e63";
        provinceElement.style.stroke = "#5d0e26";
    } else {
        provinceElement.style.fill = "#5a8a5e";
        provinceElement.style.stroke = "#0f1a08";
    }
    
    const provinceId = provinceElement.id;
    showProvinceInfo(provinceId);

    zoomToProvince(provinceElement);
}

function showProvinceInfo(provinceId) {
    const province = provinceData[provinceId];
    const infoPanel = document.getElementById("info-panel");
    const provinceMapContainer = document.getElementById("province-map-container");
    const provinceMapImage = document.getElementById("province-map-image");
    
    if (!province) {
        console.error("Province data not found for:", provinceId);
        return;
    }
    
    const provinceName = document.getElementById("province-name");
    const infoContent = document.getElementById("info-content");
    
    provinceName.textContent = province.name;
    
    if (province.province_map) {
        provinceMapImage.src = `../${province.province_map}`;
        provinceMapImage.alt = `Peta ${province.name}`;
        provinceMapImage.style.display = "block";
        provinceMapContainer.classList.add("visible");
    } else {
        provinceMapContainer.classList.remove("visible");
    }
    
    infoContent.innerHTML = `
        <div class="province-info">
            <img src="../${province.image}" alt="${province.name}" class="province-image" onerror="this.style.display=\'none\'"/>
            
            <div class="capital-info">
                <strong>Ibu Kota: ${province.capital}</strong>
            </div>
            
            <div class="info-section">
                <h4><i class="fas fa-landmark"></i> Budaya</h4>
                <p>${province.culture}</p>
            </div>
            
            <div class="info-section">
                <h4><i class="fas fa-utensils"></i> Makanan Khas</h4>
                <p>${province.food}</p>
            </div>
            
            <div class="info-section">
                <h4><i class="fas fa-music"></i> Tarian Tradisional</h4>
                <p>${province.dance}</p>
            </div>
            
            <div class="info-section">
                <h4><i class="fas fa-home"></i> Rumah Adat</h4>
                <p>${province.traditional_house}</p>
            </div>
        </div>
    `;

    infoPanel.classList.add("visible");
    window.parent.postMessage({ type: 'hideStatsBox' }, '*');
}

function setupEventListeners() {

    document.getElementById("zoom-in").addEventListener("click", zoomIn);
    document.getElementById("zoom-out").addEventListener("click", zoomOut);
    document.getElementById("reset-zoom").addEventListener("click", resetZoom);

    document.getElementById("close-panel").addEventListener("click", closeInfoPanel);

    document.getElementById("province-map-container").addEventListener("click", openImageZoom);
    document.getElementById("zoom-close-btn").addEventListener("click", closeImageZoom);
    document.getElementById("image-zoom-modal").addEventListener("click", function(e) {
        if (e.target === this) {
            closeImageZoom();
        }
    });

    document.addEventListener("keydown", handleKeyboard);
}

function zoomIn() {
    currentScale = Math.min(currentScale * 1.2, 3);
    updateSVGTransform();
}

function zoomOut() {
    currentScale = Math.max(currentScale / 1.2, 0.5);
    updateSVGTransform();
}

function resetZoom() {
    currentScale = 1;
    currentTranslateX = 0;
    currentTranslateY = 0;
    updateSVGTransform();
}

function closeInfoPanel() {
    const infoPanel = document.getElementById("info-panel");
    const provinceMapContainer = document.getElementById("province-map-container");
    
    infoPanel.classList.remove("visible");
    provinceMapContainer.classList.remove("visible");
    window.parent.postMessage({ type: 'showStatsBox' }, '*');

    const allProvinces = svgElement.querySelectorAll(".province");
    allProvinces.forEach(p => {
        p.classList.remove("selected");

        if (p.classList.contains("special-region")) {
            p.style.fill = "#ff69b4"; 
            p.style.stroke = "#c1185b";
        } else {
            p.style.fill = "#90c695";
            p.style.stroke = "#2d5016";
        }
    });

    resetZoom();
}

function zoomToProvince(provinceElement) {
    const bbox = provinceElement.getBBox();
    const svgWidth = svgElement.viewBox.baseVal.width;
    const svgHeight = svgElement.viewBox.baseVal.height;

    const padding = 0.2; 
    const targetWidth = bbox.width * (1 + padding);
    const targetHeight = bbox.height * (1 + padding);

    const scaleX = svgWidth / targetWidth;
    const scaleY = svgHeight / targetHeight;
    currentScale = Math.min(scaleX, scaleY);

    const centerX = bbox.x + bbox.width / 2;
    const centerY = bbox.y + bbox.height / 2;

    const infoPanelWidth = 400;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const effectiveViewportWidth = viewportWidth - infoPanelWidth;

    currentTranslateX = (effectiveViewportWidth / 2 - centerX * currentScale);
    currentTranslateY = (viewportHeight / 2 - centerY * currentScale);

    updateSVGTransform();
}

function showWelcomeMessage() {
    const provinceName = document.getElementById("province-name");
    const infoContent = document.getElementById("info-content");
    
    provinceName.textContent = "Pilih Provinsi";
    
    infoContent.innerHTML = `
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
    `;
}

function openImageZoom() {
    const provinceMapImage = document.getElementById("province-map-image");
    const zoomedImage = document.getElementById("zoomed-image");
    const imageZoomModal = document.getElementById("image-zoom-modal");
    const zoomImageTitle = document.getElementById("zoom-image-title");
    const provinceName = document.getElementById("province-name");
    
    if (provinceMapImage.src && provinceMapImage.style.display !== "none") {
        zoomedImage.src = provinceMapImage.src;
        zoomedImage.alt = provinceMapImage.alt;
        
        const currentProvinceName = provinceName.textContent;
        if (currentProvinceName && currentProvinceName !== "Pilih Provinsi") {
            zoomImageTitle.textContent = `Peta ${currentProvinceName}`;
        } else {
            zoomImageTitle.textContent = "Peta Provinsi";
        }
        
        imageZoomModal.classList.add("visible");
        
        document.body.style.overflow = "hidden";
    }
}

function closeImageZoom() {
    const imageZoomModal = document.getElementById("image-zoom-modal");
    imageZoomModal.classList.remove("visible");
    
    document.body.style.overflow = "";
}

function handleKeyboard(e) {
    switch(e.key) {
        case "+":
        case "=":
            e.preventDefault();
            zoomIn();
            break;
        case "-":
            e.preventDefault();
            zoomOut();
            break;
        case "0":
            e.preventDefault();
            resetZoom();
            break;
        case "Escape":
            const imageZoomModal = document.getElementById("image-zoom-modal");
            if (imageZoomModal.classList.contains("visible")) {
                closeImageZoom();
            } else {
                closeInfoPanel();
            }
            break;
    }
}

function hideLoadingOverlay() {
    const overlay = document.getElementById("loading-overlay");
    if (overlay) {
        overlay.style.opacity = "0";
        setTimeout(() => {
            overlay.style.display = "none";
        }, 300);
    }
}

window.addEventListener("error", function(e) {
    console.error("Global error:", e.error);
});

document.getElementById("indonesia-map").addEventListener("contextmenu", function(e) {
    e.preventDefault();
});

function animateCountUp() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(element => {
        const targetValue = element.textContent.replace(/,/g, ''); 
        const target = parseInt(targetValue);
        
        if (isNaN(target)) return; 
        
        const duration = 1500; 
        const startTime = performance.now();
        const startValue = 0;
        
        function updateCount(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(startValue + (target - startValue) * easeOutCubic);
            
            element.textContent = currentValue.toLocaleString('id-ID');
            
            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                element.textContent = target.toLocaleString('id-ID');
            }
        }
        
        element.textContent = '0';
        requestAnimationFrame(updateCount);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    setTimeout(animateCountUp, 100);
});

console.log("Script loaded successfully");


function toggleScrollIndicator(hide = false) {
    try {
        window.parent.postMessage({
            type: hide ? 'hideScrollIndicator' : 'showScrollIndicator'
        }, '*');
    } catch (e) {
        console.log('Could not send message to parent window');
    }
}

const originalShowProvinceInfo = showProvinceInfo;
showProvinceInfo = function(provinceId) {
    originalShowProvinceInfo.call(this, provinceId);
    toggleScrollIndicator(true);
};

const originalCloseInfoPanel = closeInfoPanel;
closeInfoPanel = function() {
    originalCloseInfoPanel.call(this);
    toggleScrollIndicator(false); 
};

const originalOpenImageZoom = openImageZoom;
openImageZoom = function() {
    originalOpenImageZoom.call(this);
    toggleScrollIndicator(true); 
};

const originalCloseImageZoom = closeImageZoom;
closeImageZoom = function() {
    originalCloseImageZoom.call(this);
    const infoPanel = document.getElementById("info-panel");
    if (!infoPanel.classList.contains("visible")) {
        toggleScrollIndicator(false); 
    }
};

