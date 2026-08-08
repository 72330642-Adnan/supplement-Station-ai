const form = document.getElementById('generator-form');
const generateBtn = document.getElementById('generate-btn');
const loadingIndicator = document.getElementById('loading');
const resultContainer = document.getElementById('result-container');
const resultText = document.getElementById('result-text');
const productImage = document.getElementById('product-image');
const copyBtn = document.getElementById('copy-btn');
const speakBtn = document.getElementById('speak-btn'); // voice button element
//image library for each category
const sampleImages = {
    'protein': 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=500&auto=format&fit=crop&q=60',
    'creatine': 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=500&auto=format&fit=crop&q=60',
    'pre-workout': 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500&auto=format&fit=crop&q=60',
    'vitamins': 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=60',
    'default': 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=500&auto=format&fit=crop&q=60'
};

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // // Stop previous audio speech if active while generating new description
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }

    const name = document.getElementById('supplement-name').value.trim();
    const category = document.getElementById('category').value;
    const ingredients = document.getElementById('ingredients').value.trim();
    const goal = document.getElementById('fitness-goal').value;
    const tone = document.getElementById('tone-voice').value;

    if (!name) return;

    // 1. show loading state
    generateBtn.disabled = true;
    loadingIndicator.classList.remove('d-none');
    resultContainer.classList.add('d-none');
    productImage.style.display = 'none';

    // 2. Simulate data and image generation
    setTimeout(() => {
        
        let description = `Experience premium quality with ${name}. `;
        
        if (category) {
            description += `Specially formulated in our top-tier ${category} lineup, `;
        }
        
        description += `it is designed to support your fitness journey and help you achieve maximum results. `;

        if (ingredients) {
            description += `Packed with key ingredients like ${ingredients}, it delivers optimal performance and nutrition with every serving. `;
        }

        if (goal) {
            description += `Whether your target is ${goal} or overall wellness, this product provides the exact boost you need to reach your peak. `;
        } else {
            description += `Engineered for athletes and fitness enthusiasts looking for standard-setting results. `;
        }

        //  Add Tone of Voice if provided
        if (tone) {
            description += `(Style: ${tone}) `;
        }

        description += `Fuel your potential and take your training to the next level today!`;

        // 3. select appropriate image based on name or category
        const lowerName = name.toLowerCase();
        const lowerCat = category.toLowerCase();

        let selectedImg = sampleImages['default'];

        if (lowerName.includes('protein') || lowerCat.includes('protein')) {
            selectedImg = sampleImages['protein'];
        } else if (lowerName.includes('creatine') || lowerCat.includes('creatine')) {
            selectedImg = sampleImages['creatine'];
        } else if (lowerName.includes('pre') || lowerCat.includes('pre')) {
            selectedImg = sampleImages['pre-workout'];
        } else if (lowerName.includes('vitamin') || lowerCat.includes('vitamin')) {
            selectedImg = sampleImages['vitamins'];
        }

        // 4. display results
        resultText.textContent = description;
        productImage.src = selectedImg;
        productImage.style.display = 'inline-block';
        
        resultContainer.classList.remove('d-none');
        generateBtn.disabled = false;
        loadingIndicator.classList.add('d-none');
    }, 1200);
});

// copy text feature
if (copyBtn) {
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(resultText.innerText).then(() => {
            const originalHTML = copyBtn.innerHTML;

            copyBtn.innerHTML = '<i class="bi bi-check-lg"></i> Copied!';
            copyBtn.style.backgroundColor = '#10b981';
            copyBtn.style.borderColor = '#10b981';
            copyBtn.style.color = '#ffffff';

            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
                copyBtn.style.backgroundColor = '';
                copyBtn.style.borderColor = '';
                copyBtn.style.color = '';
            }, 2000);
        });
    });
}

// (Text-to-Speech  feature )
if (speakBtn) {
    speakBtn.addEventListener('click', () => {
        if (!('speechSynthesis' in window)) {
            alert('Your browser does not support text-to-speech.');
            return;
        }

        // if already speaking,stop it
        if (window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
            speakBtn.innerHTML = '<i class="bi bi-volume-up-fill"></i> Listen';
            speakBtn.classList.remove('btn-danger');
            speakBtn.classList.add('btn-outline-light');
            return;
        }

        const textToRead = resultText.innerText;
        if (textToRead) {
            const utterance = new SpeechSynthesisUtterance(textToRead);
            utterance.lang = 'en-US'; // English speech language
            utterance.rate = 0.95;    // speed sound

            // when speech starts
            utterance.onstart = () => {
                speakBtn.innerHTML = '<i class="bi bi-stop-fill"></i> Stop';
                speakBtn.classList.remove('btn-outline-light');
                speakBtn.classList.add('btn-danger');
            };
            // when speech ends
            utterance.onend = () => {
                speakBtn.innerHTML = '<i class="bi bi-volume-up-fill"></i> Listen';
                speakBtn.classList.remove('btn-danger');
                speakBtn.classList.add('btn-outline-light');
            };

            window.speechSynthesis.speak(utterance);
        }
    });
}