// src/constants/cities.js
// Lista de cidades pré-cadastradas para o seletor de localização do
// cabeçalho. Pode futuramente ser substituída por uma busca via geocoding.

export const CITIES = [
  { label: 'Fortaleza, CE', value: 'Fortaleza,CE' },
  { label: 'Recife, PE', value: 'Recife,PE' },
  { label: 'São Paulo, SP', value: 'São Paulo,SP' },
  { label: 'Rio de Janeiro, RJ', value: 'Rio de Janeiro,RJ' },
  { label: 'Belo Horizonte, MG', value: 'Belo Horizonte,MG' },
  { label: 'Curitiba, PR', value: 'Curitiba,PR' },
  { label: 'Salvador, BA', value: 'Salvador,BA' },
  { label: 'Brasília, DF', value: 'Brasília,DF' },
  { label: 'Manaus, AM', value: 'Manaus,AM' },
];

export const DEFAULT_CITY = CITIES[0];
