const eventsData = [];

document.addEventListener('DOMContentLoaded', () => {
    fetch('events.json').then(res => res.json()).then(data => {
        eventsData.push(...data);
        renderEvents(eventsData);
        renderSidebar();
    });
});

document.getElementById('search').addEventListener('click', () => {
    const place = document.getElementById('place').value;
    const date = document.getElementById('date').value;
    const category = document.getElementById('category').value;
    let filtered = eventsData.filter(e => 
        (!place || e.place === place) &&
        (!date || e.date === date) &&
        (!category || category === 'All' || e.category === category)
    );
    filtered.sort((a, b) => b.likes - a.likes);
    renderEvents(filtered);
});

function renderEvents(events) {
    const container = document.getElementById('events');
    container.innerHTML = events.map(e => `
        <div class="event-card p-4 fade-in">
            <img src="${e.image}" alt="${e.name}" class="w-full h-32 object-cover rounded-lg mb-3">
            <h3 class="text-lg font-semibold text-gray-900">${e.name}</h3>
            <p class="text-sm text-gray-600">Likes: ${e.likes} | Price: ${e.price}</p>
            <p class="text-sm text-gray-600">Duration: ${e.duration} | Time: ${e.timing}</p>
            <p class="text-sm text-gray-600">Includes: ${e.inclusions.join(', ')}</p>
        </div>
    `).join('');
}

function renderSidebar() {
    const now = new Date().toISOString().split('T')[0];
    const ongoing = eventsData.filter(e => e.date === now).slice(0, 5);
    const upcoming = eventsData.filter(e => e.date > now).slice(0, 5);
    document.getElementById('ongoing').innerHTML = ongoing.map(e => `<li class="text-gray-700">${e.name}</li>`).join('');
    document.getElementById('upcoming').innerHTML = upcoming.map(e => `<li class="text-gray-700">${e.name}</li>`).join('');
}