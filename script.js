 console.log("JavaScript file loaded.");

document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('colorButton');
    if (button) {
        button.addEventListener('click', () => {
            document.body.style.backgroundColor = '#e0f7fa';
        });
    }
});
