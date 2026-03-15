const inputGB = document.getElementById('gbInput') as HTMLInputElement;
const displayResults = document.getElementById('results') as HTMLDivElement;

function converter(): void {
    const gb = parseFloat(inputGB.value);
    if (isNaN(gb)) {
        displayResults.innerHTML = "Aguardando valor...";
        return;
    }

    const mb = gb * 1024;
    const tb = gb / 1024;

    displayResults.innerHTML = `
        <p>Megabytes: ${mb.toLocaleString()} MB</p>
        <p>Terabytes: ${tb.toFixed(4)} TB</p>
    `;
}

inputGB.addEventListener('input', converter);