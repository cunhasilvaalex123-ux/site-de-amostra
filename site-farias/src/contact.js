// Único número do site (pedido do cliente): (33) 99929-5189
export const WA_NUMBER = '5533999295189';
export const IG_URL = 'https://www.instagram.com/auto.eletricafarias/';

export function waLink(text) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}
