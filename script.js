        // Adicionando efeito de parallax ao avatar
        document.addEventListener('mousemove', (e) => {
            const avatar = document.querySelector('.avatar');
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            
            avatar.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) scale(1.05)`;
        });

        // Efeito de digitação no título
        const title = document.querySelector('.profile-info h1');
        const originalText = title.textContent;
        title.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                title.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        // Inicia a animação de digitação após um breve delay
        setTimeout(typeWriter, 500);
        
        // Animação adicional para os elementos 3D de fundo
        document.querySelectorAll('.shape-3d').forEach((shape, index) => {
            // Adiciona um delay diferente para cada forma
            shape.style.animationDelay = `${index * 2}s`;
        });