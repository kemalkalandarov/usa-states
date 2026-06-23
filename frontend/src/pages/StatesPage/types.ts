export interface State {
  id: number;
  state: string;
  counties: number;
  population: number;
}

export interface County {
  id: number;
  county: string;
  population: number;
}

export interface StateDetails {
  state: string;
  counties: number;
  counted_counties: number;
  population: number;
  counted_population: number;
  counties_list: County[];
}
