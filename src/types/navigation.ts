export type Country = {
  name: {
    common: string;
    official: string;
  };
  capital?: string[];
  currencies?: {
    [key: string]: {
      name: string;
      symbol: string;
    };
  };
  flags: {
    svg: string;
    png: string;
  };
  region: string;
  subregion?: string;
  population: number;
  languages?: { [key: string]: string };
};

export type RootStackParamList = {
  Home: undefined;
  Details: { country: Country };
};