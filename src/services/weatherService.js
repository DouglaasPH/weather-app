// src/services/weatherService.js
//
// Camada responsável por conversar com a API pública da HG Brasil
// (https://hgbrasil.com/status/weather). Toda a lógica de rede fica
// isolada aqui para manter os componentes de UI simples.
//
// Documentação usada:
//   GET https://api.hgbrasil.com/weather?key=SUA_CHAVE&city_name=Fortaleza,CE
//
// Como obter uma chave gratuita:
//   1. Crie uma conta em https://console.hgbrasil.com
//   2. Adicione a API "HG Weather" ao seu app (plano free já é suficiente)
//   3. Copie a chave gerada e cole em `src/config/apiKey.js`
//      (veja src/config/apiKey.example.js)
//
// Caso nenhuma chave seja configurada, ou a requisição falhe (ex: sem
// internet, chave inválida, limite excedido), o serviço devolve dados de
// demonstração para que a interface continue 100% navegável — o objeto
// retornado sempre traz a flag `isDemo` para a UI avisar o usuário.

import { Platform } from 'react-native';
import { HG_BRASIL_API_KEY } from '../config/apiKey';

const BASE_URL = 'https://api.hgbrasil.com/weather';

function buildUrl(cityName) {
  const params = new URLSearchParams({
    key: HG_BRASIL_API_KEY || '',
    city_name: cityName,
    // no ambiente web o navegador exige o formato liberado para CORS
    format: Platform.OS === 'web' ? 'json-cors' : 'json',
  });
  return `${BASE_URL}?${params.toString()}`;
}

/** Normaliza o payload da HG Brasil para o formato usado pela UI. */
function normalize(results, cityLabel) {
  return {
    isDemo: false,
    city: results.city || cityLabel,
    temp: results.temp,
    max: results.forecast?.[0]?.max ?? results.temp,
    min: results.forecast?.[0]?.min ?? results.temp,
    description: results.description,
    conditionSlug: results.condition_slug,
    currently: results.currently, // "dia" | "noite"
    humidity: results.humidity,
    cloudiness: results.cloudiness,
    rain: results.rain,
    windSpeedy: results.wind_speedy,
    sunrise: results.sunrise, // ex: "05:12 am"
    sunset: results.sunset, // ex: "06:32 pm"
    date: results.date, // dd/mm/yyyy
    forecast: (results.forecast || []).map((day) => ({
      date: day.date, // dd/mm
      weekday: day.weekday,
      max: day.max,
      min: day.min,
      conditionSlug: day.condition,
      description: day.description,
      rainProbability: day.rain_probability,
    })),
  };
}

export async function fetchWeatherByCity(cityValue, cityLabel) {
  if (!HG_BRASIL_API_KEY) {
    return buildDemoWeather(cityLabel, 'Nenhuma chave da HG Brasil configurada.');
  }

  try {
    const response = await fetch(buildUrl(cityValue));
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const json = await response.json();

    if (!json.valid_key || !json.results) {
      throw new Error('Chave inválida ou cidade não encontrada.');
    }

    return normalize(json.results, cityLabel);
  } catch (error) {
    // Fallback amigável: nunca deixa a tela quebrada, apenas sinaliza
    // que os dados exibidos são de demonstração.
    return buildDemoWeather(cityLabel, error.message);
  }
}

/**
 * Dados de demonstração (offline-first) usados quando a API não está
 * configurada/disponível, para que a navegação e o layout continuem
 * totalmente funcionais durante avaliação/demo.
 */
function buildDemoWeather(cityLabel, reason) {
  return {
    isDemo: true,
    demoReason: reason,
    city: cityLabel,
    temp: 28,
    max: 31,
    min: 25,
    description: 'Chuvoso',
    conditionSlug: 'rain',
    currently: 'dia',
    humidity: 90,
    cloudiness: 6,
    rain: 4,
    windSpeedy: '19 km/h',
    sunrise: '05:12 am',
    sunset: '05:47 pm',
    date: '09/03/2026',
    forecast: [
      { date: '09/03', weekday: 'Hoje', max: 29, min: 24, conditionSlug: 'rain', rainProbability: 80 },
      { date: '10/03', weekday: 'Seg', max: 30, min: 24, conditionSlug: 'storm', rainProbability: 70 },
      { date: '11/03', weekday: 'Ter', max: 29, min: 23, conditionSlug: 'rain', rainProbability: 60 },
      { date: '12/03', weekday: 'Qua', max: 30, min: 24, conditionSlug: 'cloud', rainProbability: 30 },
      { date: '13/03', weekday: 'Qui', max: 31, min: 25, conditionSlug: 'clear_day', rainProbability: 10 },
    ],
  };
}
