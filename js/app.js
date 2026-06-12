// Main App Logic

let currentCharacter = null;

document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
});

function setupEventListeners() {
    // Selection buttons
    const selectButtons = document.querySelectorAll('.select-btn');
    selectButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const character = e.target.dataset.character;
            selectCharacter(character);
        });
    });

    // Action buttons
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const action = e.target.dataset.action;
            playAnimation(action, currentCharacter);
        });
    });
}

function selectCharacter(character) {
    currentCharacter = character;

    // Hide selection screen
    const selectionScreen = document.getElementById('selectionScreen');
    const mainScreen = document.getElementById('mainScreen');

    selectionScreen.classList.remove('active');
    mainScreen.classList.add('active');

    // Initialize Three.js scene
    const sceneContainer = document.getElementById('sceneContainer');
    initScene(sceneContainer);

    // Update character name display
    const characterName = character.charAt(0).toUpperCase() + character.slice(1);
    document.getElementById('characterName').textContent = `You are: ${characterName}`;
}

// Handle window resize
window.addEventListener('resize', () => {
    if (typeof renderer !== 'undefined') {
        const container = document.getElementById('sceneContainer');
        const width = container.clientWidth;
        const height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    }
});