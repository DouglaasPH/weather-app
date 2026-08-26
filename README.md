# Meu App — Previsão do Tempo 🌦️

Aplicativo mobile de previsão do tempo desenvolvido em **React Native (Expo, bare workflow, SDK 54)**, como desafio técnico. A interface segue o layout enviado no mock (fundo em gradiente azul, card de clima atual, indicadores de nebulosidade/umidade/vento, previsão do dia e previsão dos próximos dias).

## ✨ Funcionalidades

- Clima atual (temperatura, condição, máx./mín. do dia) da cidade selecionada
- Seletor de cidade (modal com lista pré-cadastrada de cidades brasileiras)
- Indicadores de nebulosidade, umidade e velocidade do vento
- Bloco com horário do nascer e do pôr do sol
- Bloco "Next Forecast" com a previsão dos próximos dias
- Pull-to-refresh
- Modo de demonstração automático (dados fake, claramente sinalizados na tela) quando nenhuma chave de API é configurada ou a requisição falha — o app nunca fica "quebrado" em tela branca

## 🗂️ Organização do código

```
meuapp/
├── App.js                     # ponto de entrada (SafeAreaProvider + HomeScreen)
├── src/
│   ├── screens/
│   │   └── HomeScreen.js      # tela principal, compõe os demais componentes
│   ├── components/            # componentes de UI, um por responsabilidade
│   │   ├── Header.js
│   │   ├── CurrentWeather.js
│   │   ├── StatsRow.js
│   │   ├── SunriseSunsetCard.js  # horário do nascer/pôr do sol
│   │   ├── DailyForecastList.js / DailyForecastItem.js
│   │   ├── CitySelectorModal.js
│   │   ├── DemoBanner.js
│   │   └── WeatherIcon.js
│   ├── services/
│   │   └── weatherService.js  # toda a lógica de acesso à API HG Brasil
│   ├── hooks/
│   │   └── useWeather.js      # estado de loading/erro/refresh/cidade
│   ├── constants/
│   │   ├── theme.js           # cores, espaçamentos, tipografia
│   │   └── cities.js          # lista de cidades do seletor
│   ├── utils/
│   │   ├── weatherIcons.js    # condition_slug -> emoji/gradiente
│   │   └── formatters.js      # formatação de dias da semana/horário
│   └── config/
│       ├── apiKey.js          # SUA chave (ignorado pelo git)
│       └── apiKey.example.js  # modelo versionado
```

## 🌐 API utilizada — HG Brasil Weather

Endpoint: `https://api.hgbrasil.com/weather?key=SUA_CHAVE&city_name=Fortaleza,CE`

### Como obter uma chave gratuita

1. Crie uma conta em https://console.hgbrasil.com
2. Adicione o produto **"HG Weather"** ao seu app (o plano gratuito já atende este projeto)
3. Copie a chave gerada

### Como configurar no projeto

```bash
cp src/config/apiKey.example.js src/config/apiKey.js
```

Depois edite `src/config/apiKey.js` e cole sua chave:

```js
export const HG_BRASIL_API_KEY = 'sua-chave-aqui';
```

> Sem uma chave configurada (ou se a chamada falhar por qualquer motivo — sem internet, limite excedido, cidade não encontrada), o app automaticamente exibe **dados de demonstração**, com um aviso no topo da tela, para nunca quebrar a experiência durante uma avaliação ou demo.

## ▶️ Como rodar

Pré-requisitos: Node.js 18+, e para rodar em dispositivo/emulador nativo (workflow *bare*, sem Expo Go): Android Studio (Android) e/ou Xcode (iOS, somente macOS).

```bash
# instalar dependências
npm install

# configurar a chave da API (opcional, veja seção acima)
cp src/config/apiKey.example.js src/config/apiKey.js

# rodar no Android
npm run android

# rodar no iOS (necessário macOS)
npm run ios
```

## 🛠️ Stack

- Expo SDK 54 (`bare workflow`, template `expo-template-bare-minimum`)
- React Native 0.81
- `expo-linear-gradient` para os fundos em gradiente
- `@expo/vector-icons` para os ícones de UI (localização, sino, vento, etc.)
- `react-native-safe-area-context` para respeitar áreas seguras (notch, etc.)

## 📹 Vídeo & repositório

Vídeo de demonstração e link do repositório: _adicionar aqui antes do envio_.
