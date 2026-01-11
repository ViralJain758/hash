let hashValue = document.getElementById("hashValue");
let generateHashButton = document.getElementById("generateBtn");
let lengthSlider = document.getElementById("lengthSlider");
let lengthValue = document.getElementById("lengthValue");
let lowercaseCheckbox = document.getElementById("lowercase");
let uppercaseCheckbox = document.getElementById("uppercase");
let numbersCheckbox = document.getElementById("numbers");
let symbolsCheckbox = document.getElementById("symbols");
let copyButton = document.getElementById("copyBtn");

lengthValue.textContent = lengthSlider.value;
lengthSlider.oninput = function() {
    lengthValue.textContent = this.value;
}

generateHashButton.onclick = function() {
    let length = parseInt(lengthSlider.value);
    let charset = "";
    if (lowercaseCheckbox.checked) {
        charset += "abcdefghijklmnopqrstuvwxyz";
    }
    if (uppercaseCheckbox.checked) {
        charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }
    if (numbersCheckbox.checked) {
        charset += "0123456789";
    }
    if (symbolsCheckbox.checked) {
        charset += "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    }
    if (charset === "") {
        alert("Please select at least one character type.");
        return;
    }
    let hash = "";
    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * charset.length);
        hash += charset[randomIndex];
    }
    hashValue.value = hash;
}

copyButton.onclick = function() {
    if (hashValue.value === "") {
        alert("No hash to copy. Please generate a hash first.");
        return;
    }
    navigator.clipboard.writeText(hashValue.value);
    alert("Hash copied to clipboard!");
}