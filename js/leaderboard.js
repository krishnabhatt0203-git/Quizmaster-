document.addEventListener('DOMContentLoaded', () => {
    const tbody = document.getElementById('leaderboard-body');
    if (!tbody) return;

    // Static Demo Data combined with local storage entries
    let leaderboard = Utils.getStorage('qm_leaderboard') || [
        { name: "Aarav Sharma", category: "General Science", score: "10/10", percentage: "100%" },
        { name: "Priya Patel", category: "Indian History", score: "9/10", percentage: "90%" },
        { name: "Rahul Verma", category: "Geography", score: "8/10", percentage: "80%" }
    ];

    tbody.innerHTML = '';
    leaderboard.forEach((entry, idx) => {
        const tr = document.createElement('tr');
        tr.style.borderBottom = '1px solid var(--border-color)';
        tr.innerHTML = `
            <td style="padding: 1rem;">#${idx + 1}</td>
            <td style="padding: 1rem;">${entry.name}</td>
            <td style="padding: 1rem;">${entry.category}</td>
            <td style="padding: 1rem;">${entry.score}</td>
            <td style="padding: 1rem; color: var(--accent-color); font-weight: 700;">${entry.percentage}</td>
        `;
        tbody.appendChild(tr);
    });
});