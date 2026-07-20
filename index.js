

        (function() {
            // ----- configuration -----
            const MIN = 0;
            const MAX = 25;
            const TOTAL_PIXELS = 25;

            // ----- state -----
            let count = 0;

            // ----- DOM refs -----
            const grid = document.getElementById('pixelGrid');
            const display = document.getElementById('countDisplay');
            const incBtn = document.getElementById('incrementBtn');
            const decBtn = document.getElementById('decrementBtn');
            const resetBtn = document.getElementById('resetBtn');

            // ----- build pixel grid -----
            function buildGrid() {
                grid.innerHTML = '';
                for (let i = 0; i < TOTAL_PIXELS; i++) {
                    const pixel = document.createElement('div');
                    pixel.className = 'pixel';
                    pixel.dataset.index = i;
                    grid.appendChild(pixel);
                }
            }
            buildGrid();

            // ----- update UI -----
            function render() {
                // update number
                display.textContent = count;

                // update pixels
                const pixels = grid.querySelectorAll('.pixel');
                pixels.forEach((pixel, index) => {
                    if (index < count) {
                        pixel.classList.add('active');
                    } else {
                        pixel.classList.remove('active');
                    }
                });

                // (optional) button feedback – no disable, just visual
            }

            // ----- core actions -----
            function increment() {
                if (count < MAX) {
                    count++;
                    render();
                } else {
                    // subtle bump feedback
                    display.style.transform = 'scale(1.1)';
                    setTimeout(() => display.style.transform = '', 120);
                }
            }

            function decrement() {
                if (count > MIN) {
                    count--;
                    render();
                } else {
                    display.style.transform = 'scale(0.9)';
                    setTimeout(() => display.style.transform = '', 120);
                }
            }

            function reset() {
                count = 0;
                render();
                // quick flash
                grid.style.opacity = '0.6';
                setTimeout(() => grid.style.opacity = '', 150);
            }

            // ----- attach events -----
            incBtn.addEventListener('click', increment);
            decBtn.addEventListener('click', decrement);
            resetBtn.addEventListener('click', reset);

            // keyboard support (bonus)
            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === '+') {
                    e.preventDefault();
                    increment();
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown' || e.key === '-') {
                    e.preventDefault();
                    decrement();
                } else if (e.key === 'r' || e.key === 'R') {
                    e.preventDefault();
                    reset();
                }
            });

            // initial render
            render();
        })();