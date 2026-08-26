// src/utils/weatherIcons.js
// Converte o `condition_slug` retornado pela HG Brasil (ex: "rain",
// "clear_day", "cloudly_night"...) em um emoji "fofo" (aproximando o
// estilo 3D do mock) e decide se o fundo deve usar o gradiente
// "sunny" ou "rainy/night".
//
// A HG Brasil pode alterar/adicionar slugs, então usamos correspondência
// por palavra-chave (mais tolerante) em vez de um mapa fixo 1:1.

export function getWeatherVisual(conditionSlug = '', currently = 'dia') {
  const slug = (conditionSlug || '').toLowerCase();
  const isNight = slug.includes('night') || currently === 'noite';

  if (slug.includes('storm') || slug.includes('thunder')) {
    return { emoji: '⛈️', gradient: 'rainy' };
  }
  if (slug.includes('rain') || slug.includes('drizzle')) {
    return { emoji: isNight ? '🌧️' : '🌦️', gradient: 'rainy' };
  }
  if (slug.includes('snow') || slug.includes('hail') || slug.includes('ice')) {
    return { emoji: '🌨️', gradient: 'rainy' };
  }
  if (slug.includes('fog') || slug.includes('haze') || slug.includes('mist')) {
    return { emoji: '🌫️', gradient: 'rainy' };
  }
  if (slug.includes('wind') || slug.includes('tornado')) {
    return { emoji: '🌬️', gradient: 'rainy' };
  }
  if (slug.includes('cloud')) {
    if (isNight) return { emoji: '☁️', gradient: 'night' };
    return { emoji: '⛅', gradient: 'rainy' };
  }
  if (slug.includes('clear') || slug.includes('sun') || slug === 'none_day' || slug === '') {
    if (isNight) return { emoji: '🌙', gradient: 'night' };
    return { emoji: '☀️', gradient: 'sunny' };
  }
  if (slug.includes('none_night')) {
    return { emoji: '🌙', gradient: 'night' };
  }

  // fallback seguro
  return { emoji: isNight ? '🌙' : '🌤️', gradient: isNight ? 'night' : 'sunny' };
}
