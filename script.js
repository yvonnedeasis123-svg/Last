// Simple Caesar Cipher (shift by 3)
function encryptText(text) {
  return text.replace(/[a-z]/gi, function(char) {
    let base = char === char.toUpperCase() ? 65 : 97;
    return String.fromCharCode(
      (char.charCodeAt(0) - base + 3) % 26 + base
    );
  });
}

function decryptText(text) {
  return text.replace(/[a-z]/gi, function(char) {
    let base = char === char.toUpperCase() ? 65 : 97;
    return String.fromCharCode(
      (char.charCodeAt(0) - base + 23) % 26 + base
    );
  });
}

// Encrypt button
function encryptMessage() {
  let message = document.getElementById("original").value;
  if (message.trim() === "") {
    alert("Please enter your message first!");
    return;
  }
  document.getElementById("encrypted").value = encryptText(message);
  document.getElementById("decrypted").value = "";
}

// Decrypt button
function decryptMessage() {
  let message = document.getElementById("encrypted").value;
  if (message.trim() === "") {
    alert("Please encrypt a message first!");
    return;
  }
  document.getElementById("decrypted").value = decryptText(message);
}

// Erase all button
function eraseAll() {
  document.getElementById("original").value = "";
  document.getElementById("encrypted").value = "";
  document.getElementById("decrypted").value = "";
}