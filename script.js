function updateClock() {
  const now = new Date();
  const hora = now.getHours();
  const minutos = now.getMinutes().toString().padStart(2, '0');
  const segundos = now.getSeconds().toString().padStart(2, '0');

  const dia = now.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  const horaStr = `${hora}:${minutos}:${segundos}`;
  document.getElementById('datetime').textContent = `${dia} — ${horaStr}`;

  const greeting = document.getElementById('greeting');
  const image = document.getElementById('time-image');
  const body = document.body;

  if (hora >= 5 && hora < 12) {
    greeting.textContent = '🌅 Bom dia!';
    image.src = 'https://img.freepik.com/fotos-premium/o-sol-da-manha-subindo-havia-nuvens-e-picos-de-montanhas-contra-um-padrao-borrado_40377-683.jpg';
    body.style.background = 'linear-gradient(to right, #fbd3e9, #bb377d)';
  } else if (hora >= 12 && hora < 18) {
    greeting.textContent = '☀️ Boa tarde!';
    image.src = 'https://cdn.pixabay.com/photo/2022/12/26/11/40/sky-7678824_1280.jpg';
    body.style.background = 'linear-gradient(to right, #fceabb, #f8b500)';
  } else if (hora >= 18 && hora < 21) {
    greeting.textContent = '🌇 Boa noite!';
    image.src = 'https://st4.depositphotos.com/20363444/30881/i/450/depositphotos_308814794-stock-photo-blue-sky-shining-stars-clouds.jpg';
    body.style.background = 'linear-gradient(to right, #2c3e50, #4ca1af)';
  } else {
    greeting.textContent = '🌃 Madrugada!';
    image.src = 'https://static.vecteezy.com/ti/fotos-gratis/t1/4125202-panorama-da-noite-ceu-com-nuvens-e-lua-cheia-foto.jpg';
    body.style.background = 'linear-gradient(to right, #000000, #434343)';
  }
}

// Atualiza a cada segundo
setInterval(updateClock, 1000);
updateClock();
