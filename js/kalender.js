        let eventsData = [];
        let currentDate = new Date(2025, 0, 1); // Januari 2025
        let eventsCache = null; 
        
        window.eventsData = eventsData;
        window.currentDate = currentDate;

        preloadEvents();

        document.addEventListener('DOMContentLoaded', function() {
            const calendarGrid = document.getElementById('calendarGrid');
            const currentMonthYear = document.getElementById('currentMonthYear');
            const prevMonthBtn = document.getElementById('prevMonth');
            const nextMonthBtn = document.getElementById('nextMonth');
            const eventModal = document.getElementById('eventDetails');
            const closeModalBtn = document.querySelector('.close-button');
            const eventsList = document.getElementById('eventsList');
            const monthItems = document.querySelectorAll('.month-item');
            const themeToggle = document.getElementById('calendar-theme-toggle');
            const themeIcon = document.getElementById('calendar-theme-icon');
            const kalenderContainer = document.querySelector('.kalender-container');
            
            function initTheme() {
                const savedTheme = localStorage.getItem('calendar-theme') || 'light';
                applyTheme(savedTheme);
            }
            
            function applyTheme(theme) {
                if (theme === 'dark') {
                    kalenderContainer.classList.add('dark-mode');
                    if (themeIcon) themeIcon.className = 'fas fa-moon';
                } else {
                    kalenderContainer.classList.remove('dark-mode');
                    if (themeIcon) themeIcon.className = 'fas fa-sun';
                }
                localStorage.setItem('calendar-theme', theme);
            }
            
            function toggleTheme() {
                const isDark = kalenderContainer.classList.contains('dark-mode');
                applyTheme(isDark ? 'light' : 'dark');
            }
            
            window.addEventListener('message', function(event) {
                if (event.data.type === 'themeChange') {
                    applyTheme(event.data.theme);
                }
            });
            
            function syncWithMainTheme() {
                const mainTheme = document.documentElement.getAttribute('data-theme') || 
                                localStorage.getItem('theme') || 'light';
                applyTheme(mainTheme);
            }
            
            setInterval(syncWithMainTheme, 500);
            
            if (themeToggle) {
                themeToggle.addEventListener('click', toggleTheme);
            }
            
            function hasEventOnDate(day, month, year) {
                const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
                    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
                ];
                
                return eventsData.some(event => {
                    if (event.bulan !== monthNames[month]) return false;
                    
                    const eventDateStr = event.tanggal;
                    
                    if (eventDateStr.includes('-')) {
                        const parts = eventDateStr.split(' ');
                        if (parts.length >= 3) {
                            const rangePart = parts[0];
                            if (rangePart.includes('-')) {
                                const [startDay, endDay] = rangePart.split('-').map(d => parseInt(d.trim()));
                                return day >= startDay && day <= endDay;
                            }
                        }
                    } else {
                        const dayMatch = eventDateStr.match(/^(\d+)/);
                        if (dayMatch) {
                            const eventDay = parseInt(dayMatch[1]);
                            return day === eventDay;
                        }
                    }
                    
                    return false;
                });
            }
            
            function getEventsForDate(day, month, year) {
                const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
                    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
                ];
                
                return eventsData.filter(event => {
                    if (event.bulan !== monthNames[month]) return false;
                    
                    const eventDateStr = event.tanggal;
                    
                    if (eventDateStr.includes('-')) {
                        const parts = eventDateStr.split(' ');
                        if (parts.length >= 3) {
                            const rangePart = parts[0];
                            if (rangePart.includes('-')) {
                                const [startDay, endDay] = rangePart.split('-').map(d => parseInt(d.trim()));
                                return day >= startDay && day <= endDay;
                            }
                        }
                    } else {
                        const dayMatch = eventDateStr.match(/^(\d+)/);
                        if (dayMatch) {
                            const eventDay = parseInt(dayMatch[1]);
                            return day === eventDay;
                        }
                    }
                    
                    return false;
                });
            }
            
            window.renderCalendar = function renderCalendar() {
                const year = currentDate.getFullYear();
                const month = currentDate.getMonth();
                
                const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
                    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
                ];
                currentMonthYear.textContent = `${monthNames[month]} ${year}`;
                
                monthItems.forEach(item => {
                    item.classList.remove('active');
                    if (parseInt(item.dataset.month) === month) {
                        item.classList.add('active');
                    }
                });
                
                while (calendarGrid.children.length > 7) {
                    calendarGrid.removeChild(calendarGrid.lastChild);
                }
                
                const firstDay = new Date(year, month, 1);
                const lastDay = new Date(year, month + 1, 0);
                const daysInMonth = lastDay.getDate();
                const startDay = firstDay.getDay(); // 0 = Minggu, 1 = Senin, dst
                
                for (let i = 0; i < startDay; i++) {
                    const emptyDay = document.createElement('div');
                    emptyDay.classList.add('calendar-day', 'empty');
                    calendarGrid.appendChild(emptyDay);
                }
                
                for (let i = 1; i <= daysInMonth; i++) {
                    const day = document.createElement('div');
                    day.classList.add('calendar-day');
                    
                    const dayNumber = document.createElement('div');
                    dayNumber.classList.add('day-number');
                    dayNumber.textContent = i;
                    day.appendChild(dayNumber);
                    
                    if (hasEventOnDate(i, month, year)) {
                        day.classList.add('has-event');
                        
                        const eventIndicator = document.createElement('div');
                        eventIndicator.classList.add('event-indicator');
                        day.appendChild(eventIndicator);
                        
                        day.addEventListener('click', () => {
                            const dayEvents = getEventsForDate(i, month, year);
                            if (dayEvents.length > 0) {
                                showEventDetails(dayEvents[0]);
                            }
                        });
                        day.style.cursor = 'pointer';
                    }
                    
                    calendarGrid.appendChild(day);
                }
                
                renderEventsList(month);
            }
            
            function renderEventsList(month) {
                const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
                    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
                ];
                
                const monthEvents = eventsData.filter(event => event.bulan === monthNames[month]);
                
                eventsList.innerHTML = '';
                
                monthEvents.forEach(event => {
                    const eventItem = document.createElement('li');
                    eventItem.classList.add('event-item');
                    
                    eventItem.innerHTML = `
                        <h4>${event.nama}</h4>
                        <p>${event.lokasi}</p>
                        <div class="event-date">
                            <i class="far fa-calendar-alt"></i>
                            <span>${event.tanggal}</span>
                        </div>
                    `;
                    
                    eventItem.addEventListener('click', () => showEventDetails(event));
                    eventsList.appendChild(eventItem);
                });
                
                if (monthEvents.length === 0) {
                    eventsList.innerHTML = '<p>Tidak ada acara budaya untuk bulan ini.</p>';
                }
            }
            
            function showEventDetails(event) {
                document.getElementById('modalEventName').textContent = event.nama;
                document.getElementById('modalEventLocation').textContent = event.lokasi;
                document.getElementById('modalEventMonth').textContent = event.bulan;
                document.getElementById('modalEventDate').textContent = event.tanggal;
                document.getElementById('modalEventDescription').textContent = event.deskripsi;
                
                eventModal.style.display = 'flex';
            }
            
            prevMonthBtn.addEventListener('click', () => {
                currentDate.setMonth(currentDate.getMonth() - 1);
                renderCalendar();
            });
            
            nextMonthBtn.addEventListener('click', () => {
                currentDate.setMonth(currentDate.getMonth() + 1);
                renderCalendar();
            });
            
            closeModalBtn.addEventListener('click', () => {
                eventModal.style.display = 'none';
            });
            
            eventModal.addEventListener('click', (e) => {
                if (e.target === eventModal) {
                    eventModal.style.display = 'none';
                }
            });
            
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && eventModal.style.display === 'flex') {
                    eventModal.style.display = 'none';
                }
            });
            
            monthItems.forEach(item => {
                item.addEventListener('click', () => {
                    const month = parseInt(item.dataset.month);
                    currentDate.setMonth(month);
                    renderCalendar();
                });
            });
            
            initCalendar();
            
            async function initCalendar() {
                await fetchEvents();
                
                renderCalendar();
                
                syncWithMainTheme();
            }
            
            async function fetchEvents() {
                try {
                    if (eventsCache) {
                        eventsData = eventsCache;
                        window.eventsData = eventsData;
                        return;
                    }
                    
                    const response = await fetch('data/events2025.json');
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    eventsData = await response.json();
                    eventsCache = eventsData; 
                    window.eventsData = eventsData; 
                } catch (error) {
                    console.error('Error fetching events:', error);
                    eventsData = [];
                    window.eventsData = eventsData;
                }
            }
        });
        
        async function preloadEvents() {
            try {
                const response = await fetch('data/events2025.json');
                if (response.ok) {
                    eventsCache = await response.json();
                    eventsData = eventsCache;
                    window.eventsData = eventsData;
                }
            } catch (error) {
                console.error('Error preloading events:', error);
            }
        }

