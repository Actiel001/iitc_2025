<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kalender Budaya 2025</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="css/kalender.css">
</head>
<body>
    <div class="kalender-container">
        <div class="calendar-header">
            <h1>Kalender Budaya 2025</h1>
        </div>
        
        <div class="calendar-content">
            <div class="month-navigation">
                <h2>Bulan</h2>
                <ul class="month-list">
                    <li class="month-item active" data-month="0">Januari</li>
                    <li class="month-item" data-month="1">Februari</li>
                    <li class="month-item" data-month="2">Maret</li>
                    <li class="month-item" data-month="3">April</li>
                    <li class="month-item" data-month="4">Mei</li>
                    <li class="month-item" data-month="5">Juni</li>
                    <li class="month-item" data-month="6">Juli</li>
                    <li class="month-item" data-month="7">Agustus</li>
                    <li class="month-item" data-month="8">September</li>
                    <li class="month-item" data-month="9">Oktober</li>
                    <li class="month-item" data-month="10">November</li>
                    <li class="month-item" data-month="11">Desember</li>
                </ul>
            </div>
            
            <!-- Panel kalender -->
            <div class="calendar-panel">
                <div class="calendar-controls">
                    <h3 id="currentMonthYear">Januari 2025</h3>
                    <div class="nav-buttons">
                        <button id="prevMonth" class="nav-btn"><i class="fas fa-chevron-left"></i> Sebelumnya</button>
                        <button id="nextMonth" class="nav-btn">Selanjutnya <i class="fas fa-chevron-right"></i></button>
                    </div>
                </div>
                
                <div class="calendar-grid" id="calendarGrid">
                    <div class="day-header">Min</div>
                    <div class="day-header">Sen</div>
                    <div class="day-header">Sel</div>
                    <div class="day-header">Rab</div>
                    <div class="day-header">Kam</div>
                    <div class="day-header">Jum</div>
                    <div class="day-header">Sab</div>
                </div>
            </div>
            
            <div class="events-panel">
                <h3>Acara Budaya</h3>
                <ul class="event-list" id="eventsList">
                </ul>
            </div>
        </div>
        
        <div id="eventDetails" class="event-details-modal">
            <div class="modal-content">
                <span class="close-button">&times;</span>
                <h3 id="modalEventName"></h3>
                <p><strong>Lokasi:</strong> <span id="modalEventLocation"></span></p>
                <p><strong>Bulan:</strong> <span id="modalEventMonth"></span></p>
                <p><strong>Tanggal:</strong> <span id="modalEventDate"></span></p>
                <p><strong>Deskripsi:</strong> <span id="modalEventDescription"></span></p>
            </div>
        </div>
    </div>

    <script src="js/kalender.js"></script>
</body>
</html>