// Data for Today's Classes
const classSchedule = [
    {
        time: "07:00 AM",
        name: "Morning Flow Yoga",
        instructor: "Sarah Jenkins",
        image: "https://skoop-dev-code-agent.s3.us-east-1.amazonaws.com/n8n-continue%2Faigen-1774614595055%2Fassets%2Fyoga-1774614923414.png"
    },
    {
        time: "09:30 AM",
        name: "HIIT Blast",
        instructor: "Marcus Thorne",
        image: "https://skoop-dev-code-agent.s3.us-east-1.amazonaws.com/n8n-continue%2Faigen-1774614595055%2Fassets%2Fhiit-1774614860370.png"
    },
    {
        time: "12:15 PM",
        name: "Power Cycle",
        instructor: "Elena Rodriguez",
        image: "https://skoop-dev-code-agent.s3.us-east-1.amazonaws.com/n8n-continue%2Faigen-1774614595055%2Fassets%2Fcycling-1774615037241.png"
    },
    {
        time: "03:00 PM",
        name: "Zumba Party",
        instructor: "Jessica Chen",
        image: "https://skoop-dev-code-agent.s3.us-east-1.amazonaws.com/n8n-continue%2Faigen-1774614595055%2Fassets%2Fzumba-1774614898525.png"
    },
    {
        time: "05:30 PM",
        name: "Advanced HIIT",
        instructor: "Marcus Thorne",
        image: "https://skoop-dev-code-agent.s3.us-east-1.amazonaws.com/n8n-continue%2Faigen-1774614595055%2Fassets%2Fhiit-1774614860370.png"
    },
    {
        time: "07:00 PM",
        name: "Evening Zen Yoga",
        instructor: "Sarah Jenkins",
        image: "https://skoop-dev-code-agent.s3.us-east-1.amazonaws.com/n8n-continue%2Faigen-1774614595055%2Fassets%2Fyoga-1774614923414.png"
    }
];

/**
 * Updates the current clock and date display
 */
function updateClock() {
    const now = new Date();

    // Time format: 09:00 AM
    const timeOptions = {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    };
    const timeString = now.toLocaleTimeString('en-US', timeOptions);

    // Date format: FRIDAY, MARCH 27, 2026
    const dateOptions = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    const dateString = now.toLocaleDateString('en-US', dateOptions).toUpperCase();

    document.getElementById('current-time').textContent = timeString;
    document.getElementById('current-date').textContent = dateString;
}

/**
 * Renders the schedule cards
 */
function renderSchedule() {
    const container = document.getElementById('schedule-container');
    container.innerHTML = ''; // Clear existing

    classSchedule.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'class-card';

        card.innerHTML = `
            <img class="bg-img" src="${item.image}" alt="${item.name}">
            <div class="class-info">
                <span class="class-time">${item.time}</span>
                <h2 class="class-name">${item.name}</h2>
                <div class="instructor">${item.instructor}</div>
            </div>
        `;

        container.appendChild(card);
    });
}

/**
 * Simple auto-scroll function for vertical signage or long lists
 */
function initAutoScroll() {
    const container = document.getElementById('schedule-container');
    let scrollAmount = 0;
    let step = 0.5; // Slow smooth scroll
    let isPaused = false;

    function scroll() {
        if (isPaused) return;

        // Check if we reached the bottom
        if (container.scrollTop + container.clientHeight >= container.scrollHeight - 1) {
            // Wait at bottom, then reset
            isPaused = true;
            setTimeout(() => {
                container.scrollTo({ top: 0, behavior: 'smooth' });
                setTimeout(() => { isPaused = false; }, 2000);
            }, 3000);
            return;
        }

        container.scrollTop += step;
        requestAnimationFrame(scroll);
    }

    // Only start if content exceeds container
    if (container.scrollHeight > container.clientHeight) {
        setTimeout(scroll, 5000); // Start after 5s initial delay
    }
}

// Initial Run
document.addEventListener('DOMContentLoaded', () => {
    updateClock();
    renderSchedule();

    // Update clock every second
    setInterval(updateClock, 1000);

    // Optional: Refresh page every 30 minutes to stay fresh
    setInterval(() => {
        window.location.reload();
    }, 30 * 60 * 1000);

    // Initialize auto-scroll if needed
    setTimeout(initAutoScroll, 1000);
});
