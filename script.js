window.onload = function() {
    try {
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 600;
        
        const gameCanvasDiv = document.getElementById('game-canvas');
        if (!gameCanvasDiv) {
            console.error('game-canvas div not found');
            return;
        }
        
        gameCanvasDiv.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        
        if (!ctx) {
            console.error('Could not get canvas context');
            return;
        }

        let objects = [];
        for (let i = 0; i < 5000; i++) {
            objects.push({
                x: Math.random() * 800
                y: Math.random() * 10000 - 5000
                alpha: Math.random() * 0.5 + 0.5
            });
        }

        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'white';
            objects.forEach(obj => {
                ctx.globalAlpha = obj.alpha;
                ctx.fillRect(obj.x, obj.y, 2, 2);
            });
            ctx.globalAlpha = 1.0;
        }