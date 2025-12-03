import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, ActivityIndicator, Text, Card, useTheme } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Country, RootStackParamList } from '../types/navigation';

const API_BASE = 'https://restcountries.com/v3.1';

export default function HomeScreen() {
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  
  const theme = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  async function searchCountry(countryName: string) {
    if (!countryName.trim()) {
      setCountry(null);
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(
        `${API_BASE}/name/${encodeURIComponent(countryName)}?fields=name,capital,currencies,flags,region,subregion,population,languages`
      );
      
      if (!response.ok) throw new Error('País não encontrado');
      
      const data: Country[] = await response.json();
      setCountry(data[0]);
    } catch (error) {
      setCountry(null);
      setError('País não encontrado. Tente em inglês (ex: Brazil).');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchCountry(query);
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [query]);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text variant="headlineMedium" style={{ color: theme.colors.primary, textAlign: 'center', marginBottom: 20 }}>
        Qual país você quer conhecer?
      </Text>

      <TextInput
        label="Digite o nome do país"
        value={query}
        onChangeText={setQuery}
        mode="outlined"
        left={<TextInput.Icon icon="magnify" />}
        style={styles.input}
      />

      {loading && <ActivityIndicator animating={true} size="large" style={styles.loader} />}

      {error ? (
        <Text style={{ color: theme.colors.error, textAlign: 'center' }}>{error}</Text>
      ) : null}

      {country && !loading && (
        <Card 
          style={styles.card} 
          onPress={() => navigation.navigate('Details', { country })}
        >
          <Card.Cover source={{ uri: country.flags.png }} resizeMode="cover"/>
          <Card.Content>
            <Text variant="titleLarge" style={{ marginTop: 10 }}>{country.name.common}</Text>
            <Text variant="bodyMedium">Região: {country.region}</Text>
            <Text style={{ color: theme.colors.secondary, marginTop: 5 }}>
              Toque para ver mais detalhes...
            </Text>
          </Card.Content>
        </Card>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  input: {
    marginBottom: 20,
  },
  loader: {
    marginVertical: 20,
  },
  card: {
    marginBottom: 20,
  }
});