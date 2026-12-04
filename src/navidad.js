import './navidad.css';

// La foto y el gorro se recortan y se animan juntos al cambiar de coach.
for (const photo of document.querySelectorAll('.coach-portrait img')) {
  const frame = document.createElement('span');
  frame.className = 'retrato-navidad';
  photo.replaceWith(frame);
  frame.append(photo);
}

const flakes = document.createElement('div');
flakes.className = 'nevada';
flakes.setAttribute('aria-hidden', 'true');
document.body.append(flakes);
