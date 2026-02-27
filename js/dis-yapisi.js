// ===== TOOTH DIAGRAM INTERACTIVE =====

document.addEventListener('DOMContentLoaded', () => {
  const layers = document.querySelectorAll('.tooth-layer');
  const infoPanel = document.getElementById('tooth-info-panel');

  if (!layers.length || !infoPanel) return;

  layers.forEach(layer => {
    layer.addEventListener('click', () => {
      const layerName = layer.getAttribute('data-layer');
      showLayerInfo(layerName);
      highlightLayer(layerName);
    });

    layer.addEventListener('mouseenter', () => {
      layer.style.filter = 'brightness(1.15)';
      layer.style.strokeWidth = '3';
    });

    layer.addEventListener('mouseleave', () => {
      if (!layer.classList.contains('active')) {
        layer.style.filter = '';
        layer.style.strokeWidth = '';
      }
    });
  });

  function showLayerInfo(layerName) {
    // Hide all info cards
    infoPanel.querySelectorAll('.tooth-info-card').forEach(card => {
      card.classList.remove('visible');
    });

    // Show selected info card
    const targetCard = document.getElementById('info-' + layerName);
    if (targetCard) {
      targetCard.classList.add('visible');
      targetCard.style.animation = 'none';
      targetCard.offsetHeight; // trigger reflow
      targetCard.style.animation = 'fadeIn 0.4s ease';
    }
  }

  function highlightLayer(layerName) {
    // Remove active from all layers
    layers.forEach(l => {
      l.classList.remove('active');
      l.style.filter = '';
      l.style.strokeWidth = '';
    });

    // Add active to selected layers
    layers.forEach(l => {
      if (l.getAttribute('data-layer') === layerName) {
        l.classList.add('active');
        l.style.filter = 'brightness(1.2)';
        l.style.strokeWidth = '4';
      }
    });
  }
});
