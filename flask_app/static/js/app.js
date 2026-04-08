/* flask_app/static/js/app.js */

document.addEventListener('DOMContentLoaded', () => {
    const btnAnalyze = document.getElementById('btn-analyze');
    const inputComments = document.getElementById('input-comments');
    const toggleTimestamps = document.getElementById('toggle-timestamps');
    const dashboard = document.getElementById('dashboard');
    const resultsTableBody = document.getElementById('results-body');
    const tableHeaderTimestamp = document.getElementById('th-timestamp');
    const themeToggle = document.getElementById('theme-toggle');
    const vizTrend = document.getElementById('viz-trend');
    
    // Stats Elements
    const statTotal = document.getElementById('stat-total');
    const statPos = document.getElementById('stat-pos');
    const statNeu = document.getElementById('stat-neu');
    const statNeg = document.getElementById('stat-neg');

    // Chart Images
    const imgPie = document.getElementById('img-pie');
    const imgWord = document.getElementById('img-word');
    const imgTrend = document.getElementById('img-trend');

    // Theme setup
    if (localStorage.getItem('theme') === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
    }
    
    themeToggle.addEventListener('click', () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        } else {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    });

    // Toggle Input Placeholder
    toggleTimestamps.addEventListener('change', (e) => {
        if (e.target.checked) {
            inputComments.placeholder = "Great product! | 2024-10-01\nHated it | 2024-10-02";
        } else {
            inputComments.placeholder = "Paste your comments here, one per line...";
        }
    });

    // Toast Notification
    function showToast(message, type="error") {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `⚠️ <span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 5000);
    }

    // Animate Number Counter
    function animateValue(obj, start, end, duration, isPercentage = false) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // ease-out quint
            const easeOut = 1 - Math.pow(1 - progress, 5); 
            const current = Math.floor(easeOut * (end - start) + start);
            obj.innerHTML = current + (isPercentage ? '%' : '');
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end + (isPercentage ? '%' : '');
            }
        };
        window.requestAnimationFrame(step);
    }

    // Badge styling helper
    function getSentimentBadge(sentimentValue) {
        const v = String(sentimentValue);
        if (v === '1') return '<span class="badge positive">🟢 Positive</span>';
        if (v === '-1') return '<span class="badge negative">🔴 Negative</span>';
        return '<span class="badge neutral">🔵 Neutral</span>';
    }

    async function loadChart(url, payload, imgElement) {
        try {
            imgElement.className = "shimmer img-shimmer";
            imgElement.src = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="; // transparent pixel
            
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error("Chart generation failed");
            
            const blob = await response.blob();
            imgElement.src = URL.createObjectURL(blob);
            imgElement.className = "";
        } catch (e) {
            showToast(`Failed to load chart: ${url}`);
            imgElement.className = "";
        }
    }

    btnAnalyze.addEventListener('click', async () => {
        const rawText = inputComments.value.trim();
        if (!rawText) {
            showToast("Please enter some comments first");
            return;
        }

        const useTimestamps = toggleTimestamps.checked;
        const lines = rawText.split('\n').filter(line => line.trim().length > 0);
        
        let payload = {};
        let endpoint = '';

        if (useTimestamps) {
            endpoint = '/predict_with_timestamps';
            const commentsPayload = [];
            for (let i=0; i<lines.length; i++) {
                const parts = lines[i].split('|');
                if (parts.length < 2) {
                    showToast(`Line ${i+1} is missing a timestamp separated by |`);
                    return;
                }
                commentsPayload.push({
                    text: parts[0].trim(),
                    timestamp: parts[1].trim()
                });
            }
            payload = { comments: commentsPayload };
        } else {
            endpoint = '/predict';
            payload = { comments: lines.map(line => line.trim()) };
        }

        // UI Loading State
        btnAnalyze.disabled = true;
        btnAnalyze.classList.add('loading');
        dashboard.classList.remove('active');
        
        // Reset counters and chart src to shimmer
        statTotal.innerHTML = "0";
        statPos.innerHTML = "0%";
        statNeu.innerHTML = "0%";
        statNeg.innerHTML = "0%";

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) throw new Error(await response.text());
            
            const results = await response.json();
            
            // Calculate stats
            let posCount = 0, neuCount = 0, negCount = 0;
            const plainComments = [];
            
            results.forEach(r => {
                const s = String(r.sentiment);
                if (s === '1') posCount++;
                else if (s === '-1') negCount++;
                else neuCount++;
                
                plainComments.push(useTimestamps ? r.comment : r.comment);
            });

            const total = results.length;
            const posPct = total > 0 ? Math.round((posCount / total) * 100) : 0;
            const neuPct = total > 0 ? Math.round((neuCount / total) * 100) : 0;
            const negPct = total > 0 ? Math.round((negCount / total) * 100) : 0;

            // Render Table
            resultsTableBody.innerHTML = '';
            tableHeaderTimestamp.style.display = useTimestamps ? 'table-cell' : 'none';
            
            results.forEach((r, index) => {
                const tr = document.createElement('tr');
                tr.style.animationDelay = `${index * 50}ms`;
                if (useTimestamps) {
                    tr.innerHTML = `
                        <td>${r.comment}</td>
                        <td>${getSentimentBadge(r.sentiment)}</td>
                        <td>${r.timestamp}</td>
                    `;
                } else {
                    tr.innerHTML = `
                        <td>${r.comment}</td>
                        <td>${getSentimentBadge(r.sentiment)}</td>
                    `;
                }
                resultsTableBody.appendChild(tr);
            });

            // Show dashboard
            dashboard.classList.add('active');
            
            // Smooth scroll
            dashboard.scrollIntoView({ behavior: 'smooth', block: 'start' });

            // Animate Stats
            animateValue(statTotal, 0, total, 800);
            animateValue(statPos, 0, posPct, 800, true);
            animateValue(statNeu, 0, neuPct, 800, true);
            animateValue(statNeg, 0, negPct, 800, true);

            // Fetch Charts asynchronously
            // 1. Pie Chart
            const countPayload = { sentiment_counts: { "1": posCount, "0": neuCount, "-1": negCount } };
            loadChart('/generate_chart', countPayload, imgPie);

            // 2. Word Cloud
            const wordPayload = { comments: plainComments };
            loadChart('/generate_wordcloud', wordPayload, imgWord);

            // 3. Trend Graph
            if (useTimestamps) {
                vizTrend.classList.add('active');
                const trendData = results.map(r => ({ sentiment: r.sentiment, timestamp: r.timestamp }));
                loadChart('/generate_trend_graph', { sentiment_data: trendData }, imgTrend);
            } else {
                vizTrend.classList.remove('active');
            }

        } catch (err) {
            showToast(err.message || "An error occurred");
        } finally {
            btnAnalyze.disabled = false;
            btnAnalyze.classList.remove('loading');
        }
    });
});
