document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('session-form').addEventListener('submit', function(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const modality = document.getElementById('modality').value;
  const message = document.getElementById('message').value.trim();
  const text = `Hola Carolina, soy ${name}. Quisiera solicitar una sesión de escucha consciente. Preferencia: ${modality}.${message ? `\nTe comparto: ${message}` : ''}\n¿Podemos coordinar día y horario?`;
  window.open(`https://wa.me/5491136248844?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
}
