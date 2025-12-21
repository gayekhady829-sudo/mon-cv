document.addEventListener('DOMContentLoaded', () => {
    
    const contactElements = document.querySelectorAll('.contact-section h3 p');
    
    const lineDelay = 400; 
    const charDelay = 35;  
    
    let currentLineDelay = 0;
    
    contactElements.forEach(el => {
        el.dataset.originalHtml = el.innerHTML; 
        
        el.style.opacity = '0';

        el.innerHTML = '';
    });
    
    const typeLine = (element, delayBeforeStart) => {
        setTimeout(() => {
            
            element.style.opacity = '1'; 
            
            const originalHtml = element.dataset.originalHtml;
            let index = 0;
            
            const parts = originalHtml.match(/(<i.*?<\/i>)|([^<]+)/g);
            if (!parts) return; 
            
            const addNextPart = () => {
                if (index < parts.length) {
                    const part = parts[index];
                    
                    if (part.startsWith('<i')) {
                        element.innerHTML += part;
                        index++;
                        addNextPart(); 
                        
                    } else {
                        let textIndex = 0;
                        const textInterval = setInterval(() => {
                            if (textIndex < part.length) {
                                element.innerHTML += part.charAt(textIndex);
                                textIndex++;
                            } else {
                                clearInterval(textInterval); 
                                index++;
                                addNextPart(); 
                            }
                        }, charDelay);
                    }
                }
            };
            
            addNextPart();
            
        }, delayBeforeStart);
    };

    contactElements.forEach(el => {
        typeLine(el, currentLineDelay);
        currentLineDelay += lineDelay;
    });
});