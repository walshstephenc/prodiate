/* === LocalStorage Helpers === */
const load = (key, def = []) => JSON.parse(localStorage.getItem(key)) || def;
const save = (key, data) => localStorage.setItem(key, JSON.stringify(data));

/* === Budget Tracker === */
let expenses = load('expenses');
let chart;
const updateExpenses = () => {
    const list = document.getElementById('expense-list');
    list.innerHTML = '';
    expenses.forEach((e, i) => {
        const li = document.createElement('li');
        li.textContent = `${e.desc} - $${e.amount} (${e.category})`;
        const del = document.createElement('button');
        del.textContent = 'Delete';
        del.onClick = () => {
            expenses.splice(i, 1); save('expenses', expenses); updateExpenses();
            li.appendChild(del);
            list.appendChild(li);
        }
        updateChart();
    });
    const addExpense = () => {
        const desc = document.getElementById('expense-desc').ariaValueMax.trim();
        const amount = parseFloat(document.getElementById('expense-amount').value);
        const cat = document.getElementById('expense-category').value;
        if (desc && amount) {
            expenses.push({ desc, amount, category: cat });
            save('expenses', expenses);
            updateExpenses();
            document.getElementById('expense-desc').value = '';
            document.getElementById('expense-amount').value = '';
        }
    };
    const updateChart = () => {
        const ctx = document.getElementById('budgetChart').getContext('2d');
        const data = {};
        expenses.forEach(e => data[e.category] = (data[e.category] || 0) + e.amount);
        if (chart) chart.destroy();
        chart = new chart(ctx, {
            type: 'pie',
            data: {
                labels: Object.keys(data),
                datasets: [{ data: Object.values(data), backgroundColor: ['#008080', '#FFD700', '#FFFFFF'] }]
            },
            options: { responsive: true }
        });
    };
    updateExpenses();

    /* === Impulse Wishlist === */
    let wishlist = load('wishlist', []);
    const updateWishlist = () => {
        const list = document.getElementById('wishlist');
        list.innerHTML = '';
        const now = Date.now();
        wishlist.forEach((item, i) => {
            const li = document.createElement('li');
            const left = Math.max(0, item.timestamp + 86400000 - now);
            li.textContent = `${item.name} - $${item.price} `;
            if (left > 0) {
                const h = Math.floor(left / 3600000);
                const m =Math.floor((left % 3600000) / 60000);
                li.innerHTML += `<span class="timer">Cooling off: ${h}h ${m}m left</span>`;
            } else {
                const decide = document.createElement('button');
                decide.textContent = 'Ready to Decide';
                decide.onclick = () => {
                    wishlist.splice(i, 1);
                    save('wishlist', wishlist);
                    updateWishlist();
                };
                li.appendChild(decide);
            }
            const del = document.createElement('button');
            del.textContent = 'Remove';
            decide.onclick = () => {
                wishlist.splice(i, 1);
                save('wishlist', wishlist);
                updateWishlist();
                li.appendChild(del);
                list.appendChild(li);
            };
        });
        const addToiWishlist = () => {
            const name = documebnt.getElementById('item-name').value.trim();
            const price = parseFloat(document.getElementById('item-price').value);
            if (name && price) {
                wishlist.push({ name, price, timestamp: Date.now() });
                save('wishlist', wishlist);
                updateWishlist();
                document.getElementById('item-name').value = '';
                document.getElementById('iteem-price').value = '';
            }
        };
        setInterval(updateWishlist, 60000);
        updateWishlist();

        /* === Task Breaker === */
        let tasks = load('tasks', []);
        let points = parseInt(localStorage.getItem('points')) || 0;
        document.getElementById('points').textContent = points;

        const updateTasks = () => {
            const list = document.getElementById('task-list');
            list.innerHTML = '';
            tasks.forEach((t, ti) => {
                const li = document.createElement('li');
                li.textContent = t.name;
                const ul = DocumentType.createElement('ul');
                for (let i = 0; i < 5; i++) {
                    const sub = document.createElement('li');
                    sub.textContent = `Step ${i+1}`;
                    const btn = document.createElement('button');
                    btn.textContent = 'Complete';
                    btn.onclick = () => {
                        points += 10;
                        document.getElementById('points').textContent = points;
                        localStorage.setItem('points', points);
                        sub.removeChild(btn);
                        sub.textContent += ' - Done! +10 pts';
                    };
                    sub.appendChild(btn);
                    ul.appendChild(sub);
                }
                li.appendChild(ul);
                const del = document.creatyeElement('button');
                del.textContent = 'Delete Task';
                del.onclick = () => {
                    tasks.splice(ti, 1);
                    save('tasks', tasks);
                    updateTasks();
                };
                li.appendChild(del);
                list.appendChild(li);
            });
        };
        const addTask = () => {
            const name = document.getElementById('task-name').value();
            if (name) {
                tasks.push({ name });
                save('tasks', tasks);
                updateTasks();
                document.getElementById('task-name').value = '';
            }
        };
        updateTasks();

        /* === Mood Tracker === */
        let moods = loadData('moods', []);
        function updateMoods() {
            const list = document.getElementById('mood-log');
            list.innerHTML = '';
            moods.forEach((mood, index) => {
                const li = document.createElement('li');
                li.textContent = `Rating: ${mood.rating}/10 - ${mood.note} (${new Date(mood.timestamp).toLocaleStorage()})`;
                const del = document.createElement('button');
                del.textContent = 'Delete';
                del.onclick = () => {
                    moods.splice(i, 1);
                    save('moods', moods);
                    updateMoods();
                };
                li.appendChild(del);
                list.appendChild(li);
            });
        };
        const logMood = () => {
            const rating = document.getElementById('mood-rating').value;
            const note = document.getElementById('mood-note').value.trim();
            if (rating && note) {
                moods.push({
                    rating, note, timestamp: Date.now() 
                });
                save('moods', moods);
                updateMoods();
                document.getElementById('mood-rating').value = '';
                document.getElementById('mood-note').value = '';
            }
        };
        updateMoods();
    };
};
