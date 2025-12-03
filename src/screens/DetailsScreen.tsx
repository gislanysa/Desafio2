import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { Card, Text, List, Divider, useTheme, Button } from 'react-native-paper';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../types/navigation';

type DetailsScreenRouteProp = RouteProp<RootStackParamList, 'Details'>;

export default function DetailsScreen() {
  const route = useRoute<DetailsScreenRouteProp>();
  const navigation = useNavigation();
  const theme = useTheme();
  const { country } = route.params;

  const formatNumber = (num: number) => new Intl.NumberFormat('pt-BR').format(num);

  const getCurrencies = () => {
    if (!country.currencies) return 'N/A';
    return Object.values(country.currencies)
      .map(c => `${c.name} (${c.symbol})`)
      .join(', ');
  };

  const getLanguages = () => {
    if (!country.languages) return 'N/A';
    return Object.values(country.languages).join(', ');
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Card style={styles.card}>
        <Card.Cover source={{ uri: country.flags.png }} resizeMode="cover" style={styles.flag} />
        <Card.Content>
          <Text variant="headlineLarge" style={styles.title}>{country.name.common}</Text>
          <Text variant="titleMedium" style={{color: '#666'}}>{country.name.official}</Text>
        </Card.Content>
      </Card>

      <List.Section>
        <List.Subheader style={{ color: theme.colors.primary }}>Informações Gerais</List.Subheader>
        
        <List.Item
          title="Capital"
          description={country.capital?.join(', ') || 'N/A'}
          left={props => <List.Icon {...props} icon="city" />}
        />
        <Divider />
        <List.Item
          title="População"
          description={formatNumber(country.population)}
          left={props => <List.Icon {...props} icon="account-group" />}
        />
        <Divider />
        <List.Item
          title="Região / Sub-região"
          description={`${country.region} - ${country.subregion || ''}`}
          left={props => <List.Icon {...props} icon="map-marker" />}
        />
        <Divider />
        <List.Item
          title="Moeda"
          description={getCurrencies()}
          left={props => <List.Icon {...props} icon="cash" />}
        />
        <Divider />
        <List.Item
          title="Idiomas"
          description={getLanguages()}
          left={props => <List.Icon {...props} icon="translate" />}
        />
      </List.Section>

      <Button 
        mode="contained" 
        onPress={() => navigation.goBack()} 
        style={styles.button}
      >
        Voltar para a Busca
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    margin: 16,
    elevation: 4
  },
  flag: {
    backgroundColor: '#fff',
    height: 200,
  },
  title: {
    marginTop: 16,
    fontWeight: 'bold',
  },
  button: {
    margin: 16,
    marginBottom: 32,
  }
});