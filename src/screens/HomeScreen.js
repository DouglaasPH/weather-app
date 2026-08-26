import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CitySelectorModal from '../components/CitySelectorModal';
import CurrentWeather from '../components/CurrentWeather';
import DailyForecastList from '../components/DailyForecastList';
import DemoBanner from '../components/DemoBanner';
import Header from '../components/Header';
import StatsRow from '../components/StatsRow';
import SunriseSunsetCard from '../components/SunriseSunsetCard';
import { gradients } from '../constants/theme';
import { useWeather } from '../hooks/useWeather';
import { getWeatherVisual } from '../utils/weatherIcons';

export default function HomeScreen() {
  const { city, weather, loading, refreshing, error, changeCity, refresh } = useWeather();
  const [cityModalVisible, setCityModalVisible] = useState(false);

  const gradientKey = weather ? getWeatherVisual(weather.conditionSlug, weather.currently).gradient : 'sunny';

  return (
    <LinearGradient colors={gradients[gradientKey]} style={styles.flex}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.flex} edges={['top', 'bottom']}>
        <Header
          cityLabel={city.label}
          onPressCity={() => setCityModalVisible(true)}
          onPressNotifications={() => {}}
        />

        {loading && !weather ? (
          <View style={styles.centered}>
            <ActivityIndicator color="#FFFFFF" size="large" />
          </View>
        ) : error && !weather ? (
          <View style={styles.centered}>
            <Text style={styles.errorText}>Não foi possível carregar o clima.</Text>
          </View>
        ) : (
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor="#FFFFFF" />
            }
          >
            {weather.isDemo && <DemoBanner />}

            <CurrentWeather
              temp={weather.temp}
              max={weather.max}
              min={weather.min}
              description={weather.description}
              conditionSlug={weather.conditionSlug}
              currently={weather.currently}
            />

            <StatsRow
              cloudiness={weather.cloudiness}
              humidity={weather.humidity}
              windSpeedy={weather.windSpeedy}
            />

            <SunriseSunsetCard sunrise={weather.sunrise} sunset={weather.sunset} />

            <DailyForecastList days={weather.forecast.slice(1)} />
          </ScrollView>
        )}

        <CitySelectorModal
          visible={cityModalVisible}
          selectedValue={city.value}
          onSelect={changeCity}
          onClose={() => setCityModalVisible(false)}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  errorText: { color: '#FFFFFF', fontSize: 14 },
  scrollContent: { paddingBottom: 32 },
});
