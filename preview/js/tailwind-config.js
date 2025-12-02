// Configuration Tailwind commune
if (typeof tailwind !== 'undefined') {
    tailwind.config = {
        theme: {
            extend: {
                colors: {
                    sage: '#9BBF8A',
                    darkgreen: '#2D5016',
                    offwhite: '#FAFAF8',
                    beige: '#E9DDC7',
                    anthracite: '#1A1A1A',
                    gold: '#FF8C00',
                    orange: '#FF6B35',
                    lightgreen: '#7CB342',
                    darkorange: '#E65100'
                },
                fontFamily: {
                    heading: ['Graphik', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
                    body: ['Graphik', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif']
                }
            }
        }
    };
}

