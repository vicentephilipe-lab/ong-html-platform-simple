/* ========================================
   MÁSCARAS DE INPUT
   ======================================== */

function maskCPF(event) {
  let value = event.target.value.replace(/\D/g, '');
  if (value.length > 11) value = value.slice(0, 11);
  if (value.length > 9) {
    value = value.slice(0, 3) + '.' + value.slice(3, 6) + '.' + value.slice(6, 9) + '-' + value.slice(9);
  } else if (value.length > 6) {
    value = value.slice(0, 3) + '.' + value.slice(3, 6) + '.' + value.slice(6);
  } else if (value.length > 3) {
    value = value.slice(0, 3) + '.' + value.slice(3);
  }
  event.target.value = value;
}

function maskPhone(event) {
  let value = event.target.value.replace(/\D/g, '');
  if (value.length > 11) value = value.slice(0, 11);
  if (value.length > 7) {
    value = '(' + value.slice(0, 2) + ') ' + value.slice(2, 7) + '-' + value.slice(7);
  } else if (value.length > 2) {
    value = '(' + value.slice(0, 2) + ') ' + value.slice(2);
  } else if (value.length > 0) {
    value = '(' + value;
  }
  event.target.value = value;
}

function maskCEP(event) {
  let value = event.target.value.replace(/\D/g, '');
  if (value.length > 8) value = value.slice(0, 8);
  if (value.length > 5) {
    value = value.slice(0, 5) + '-' + value.slice(5);
  }
  event.target.value = value;
}

// Inicializar máscaras
document.addEventListener('DOMContentLoaded', function() {
  const cpfInput = document.getElementById('cpf');
  const phoneInput = document.getElementById('telefone');
  const cepInput = document.getElementById('cep');
  
  if (cpfInput) cpfInput.addEventListener('input', maskCPF);
  if (phoneInput) phoneInput.addEventListener('input', maskPhone);
  if (cepInput) cepInput.addEventListener('input', maskCEP);
});
