document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const slopesGrid = document.getElementById('slopesGrid');
    const searchInput = document.getElementById('searchInput');
    const regionFilter = document.getElementById('regionFilter');
    const difficultyFilter = document.getElementById('difficultyFilter');
    const resultsCount = document.getElementById('resultsCount');
    let map;
    let markers = [];
    let allSlopes = [];

    // Initialize Map
    function initMap() {
        // Center on Poland
        map = L.map('map-section').setView([52.0693, 19.4803], 6);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(map);
    }

    // Data embedded directly to avoid CORS issues when running locally without a server
    allSlopes = [
        {
            "id": "szczyrk-mountain-resort",
            "name": "Szczyrk Mountain Resort",
            "region": "Śląskie",
            "city": "Szczyrk",
            "coordinates": {
                "lat": 49.6969,
                "lng": 18.9926
            },
            "difficulty": [
                "easy",
                "medium",
                "hard"
            ],
            "description": "Jeden z największych ośrodków narciarskich w Polsce, oferujący ponad 23 km tras o zróżnicowanym stopniu trudności.",
            "link": "https://www.szczyrkowski.pl/"
        },
        {
            "id": "zieleniec-sport-arena",
            "name": "Zieleniec Sport Arena",
            "region": "Dolnośląskie",
            "city": "Duszniki-Zdrój",
            "coordinates": {
                "lat": 50.3333,
                "lng": 16.3917
            },
            "difficulty": [
                "easy",
                "medium",
                "hard"
            ],
            "description": "Ośrodek z mikroklimatem zbliżonym do alpejskiego, oferujący ponad 23 km tras narciarskich.",
            "link": "https://zieleniec.pl/"
        },
        {
            "id": "bialka-tatrzanska-kotelnica",
            "name": "Kotelnica Białczańska",
            "region": "Małopolskie",
            "city": "Białka Tatrzańska",
            "coordinates": {
                "lat": 49.3944,
                "lng": 20.1000
            },
            "difficulty": [
                "easy",
                "medium"
            ],
            "description": "Najpopularniejszy ośrodek narciarski w Polsce, idealny dla rodzin i początkujących narciarzy. Szerokie trasy i nowoczesna infrastruktura.",
            "link": "https://bialkatatrzanska.pl/"
        },
        {
            "id": "czarna-gora-resort",
            "name": "Czarna Góra Resort",
            "region": "Dolnośląskie",
            "city": "Sienna",
            "coordinates": {
                "lat": 50.2520,
                "lng": 16.8040
            },
            "difficulty": [
                "medium",
                "hard"
            ],
            "description": "Nowoczesny ośrodek w Masywie Śnieżnika, znany z wymagających tras i szybkiej Luxtorpedy.",
            "link": "https://czarnagora.pl/"
        },
        {
            "id": "jaworzyna-krynicka",
            "name": "Stacja Narciarska Jaworzyna Krynicka",
            "region": "Małopolskie",
            "city": "Krynica-Zdrój",
            "coordinates": {
                "lat": 49.4216,
                "lng": 20.9304
            },
            "difficulty": [
                "medium",
                "hard"
            ],
            "description": "Najdłuższa oświetlona trasa w Polsce i nowoczesna kolej gondolowa. Wspaniałe widoki na Beskidy.",
            "link": "https://jaworzynakrynicka.pl/"
        },
        {
            "id": "kaspro-kasprowy-wierch",
            "name": "PKL Kasprowy Wierch",
            "region": "Małopolskie",
            "city": "Zakopane",
            "coordinates": {
                "lat": 49.2319,
                "lng": 19.9817
            },
            "difficulty": [
                "hard"
            ],
            "description": "Jedyne w Polsce trasy o charakterze alpejskim. Kultowa góra dla zaawansowanych narciarzy.",
            "link": "https://www.pkl.pl/kasprowy-wierch/kasprowy.html"
        },
        {
            "id": "szrenica-ski-arena",
            "name": "Szrenica Ski Arena",
            "region": "Dolnośląskie",
            "city": "Szklarska Poręba",
            "coordinates": {
                "lat": 50.7963,
                "lng": 15.5126
            },
            "difficulty": [
                "easy",
                "medium",
                "hard"
            ],
            "description": "Długie nartostrady w tym słynna Lolobrygida (4400m). Doskonałe warunki śniegowe w Karkonoszach.",
            "link": "https://szrenicaskiarena.pl/"
        },
        {
            "id": "master-ski-tylicz",
            "name": "Master-Ski Tylicz",
            "region": "Małopolskie",
            "city": "Tylicz",
            "coordinates": {
                "lat": 49.3900,
                "lng": 21.0200
            },
            "difficulty": [
                "easy",
                "medium"
            ],
            "description": "Rodzinna stacja narciarska z szerokimi stokami i szkółkami dla dzieci.",
            "link": "https://master-ski.pl/"
        },
        {
            "id": "kasina-ski",
            "name": "Kasina Ski & Bike Park",
            "region": "Małopolskie",
            "city": "Kasina Wielka",
            "coordinates": {
                "lat": 49.7214,
                "lng": 20.1465
            },
            "difficulty": [
                "medium",
                "hard"
            ],
            "description": "Najdłuższy i położony najbliżej Krakowa oświetlony stok narciarski.",
            "link": "https://kasinaski.pl/"
        },
        {
            "id": "wisla-nowa-osada",
            "name": "Stacja Narciarska Nowa Osada",
            "region": "Śląskie",
            "city": "Wisła",
            "coordinates": {
                "lat": 49.6358,
                "lng": 18.8876
            },
            "difficulty": [
                "easy",
                "medium"
            ],
            "description": "Popularny ośrodek w Wiśle z nowoczesną koleją krzesełkową dla 4 osób.",
            "link": "https://nowaosada.pl/"
        }
    ];

    // Initialize with static data
    initMap();
    renderSlopes(allSlopes);
    addMapMarkers(allSlopes, false); // False = Keep default map view (whole Poland)

    // Render Cards
    function renderSlopes(slopes) {
        slopesGrid.innerHTML = '';

        if (slopes.length === 0) {
            slopesGrid.innerHTML = '<div class="no-results">Nie znaleziono stoków spełniających kryteria.</div>';
            resultsCount.innerText = 'Brak wyników';
            return;
        }

        resultsCount.innerText = `Znaleziono: ${slopes.length}`;

        slopes.forEach(slope => {
            const card = document.createElement('div');
            card.className = 'slope-card';

            // Determine difficulty badge class and text
            let diffClass = 'diff-mixed';
            let diffText = 'Mieszane';
            if (slope.difficulty.length === 1) {
                if (slope.difficulty.includes('easy')) { diffClass = 'diff-easy'; diffText = 'Łłatwy'; }
                else if (slope.difficulty.includes('medium')) { diffClass = 'diff-medium'; diffText = 'Średni'; }
                else if (slope.difficulty.includes('hard')) { diffClass = 'diff-hard'; diffText = 'Trudny'; }
            }

            // Image placeholder generator based on ID (for demo consistency)
            // In a real app, these would be real image URLs
            const bgImage = getPlaceholderImage(slope.id);

            card.innerHTML = `
                <div class="card-image-header" style="background-image: url('${bgImage}');">
                    <span class="difficulty-badge ${diffClass}">${diffText}</span>
                </div>
                <div class="card-content">
                    <div class="card-region">${slope.region}</div>
                    <h3 class="card-title">${slope.name}</h3>
                    <p class="card-desc">${slope.description}</p>
                    <div class="card-footer">
                        <div class="location-tag">
                            <i class="fa-solid fa-location-dot"></i> ${slope.city}
                        </div>
                        <a href="${slope.link}" target="_blank" class="btn-visit">Zobacz <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            `;

            // Interaction: Click card to fly to map
            card.addEventListener('mouseenter', () => {
                const marker = markers.find(m => m.slopeId === slope.id);
                if (marker) marker.openPopup();
            });

            slopesGrid.appendChild(card);
        });
    }

    // Map Markers
    function addMapMarkers(slopes, shouldFitBounds = true) {
        // Clear existing markers
        markers.forEach(m => map.removeLayer(m));
        markers = [];

        const bounds = L.latLngBounds();

        slopes.forEach(slope => {
            const marker = L.marker([slope.coordinates.lat, slope.coordinates.lng])
                .addTo(map)
                .bindPopup(`<b>${slope.name}</b><br>${slope.city}<br><a href="${slope.link}" target="_blank">Strona www</a>`);

            marker.slopeId = slope.id; // Link marker to data
            markers.push(marker);
            bounds.extend([slope.coordinates.lat, slope.coordinates.lng]);
        });

        if (slopes.length > 0 && shouldFitBounds) {
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }

    // Filtering Logic
    function filterSlopes() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedRegion = regionFilter.value;
        const selectedDifficulty = difficultyFilter.value;

        const filtered = allSlopes.filter(slope => {
            // Search Text
            const matchesSearch = slope.name.toLowerCase().includes(searchTerm) ||
                slope.city.toLowerCase().includes(searchTerm) ||
                slope.region.toLowerCase().includes(searchTerm);

            // Region
            const matchesRegion = selectedRegion === 'all' || slope.region === selectedRegion;

            // Difficulty
            const matchesDifficulty = selectedDifficulty === 'all' || slope.difficulty.includes(selectedDifficulty);

            return matchesSearch && matchesRegion && matchesDifficulty;
        });

        renderSlopes(filtered);
        addMapMarkers(filtered);
    }

    // Event Listeners
    searchInput.addEventListener('input', filterSlopes);
    regionFilter.addEventListener('change', filterSlopes);
    difficultyFilter.addEventListener('change', filterSlopes);

    // Helpers
    function getPlaceholderImage(id) {
        // High quality winter/ski images from Unsplash
        const images = {
            'szczyrk-mountain-resort': 'https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=800&q=80',
            'zieleniec-sport-arena': 'https://images.unsplash.com/photo-1674757274944-f69932c91cd0?auto=format&fit=crop&w=800&q=80',
            'bialka-tatrzanska-kotelnica': 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
            'czarna-gora-resort': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=800&q=80',
            'jaworzyna-krynicka': 'https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?auto=format&fit=crop&w=800&q=80',
            'kaspro-kasprowy-wierch': 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&fit=crop&w=800&q=80',
            'szrenica-ski-arena': 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=800&q=80',
            'master-ski-tylicz': 'https://images.unsplash.com/photo-1694943039698-7526264f4dbe?auto=format&fit=crop&w=800&q=80',
            'kasina-ski': 'https://images.unsplash.com/photo-1682695282679-0608696edfd4?auto=format&fit=crop&w=800&q=80',
            'wisla-nowa-osada': 'https://images.unsplash.com/photo-1582738927636-af589f304f13?auto=format&fit=crop&w=800&q=80'
        };
        return images[id] || 'https://images.unsplash.com/photo-1480112726588-ac4344c20ceb?auto=format&fit=crop&w=800&q=80'; // Fallback
    }
});
