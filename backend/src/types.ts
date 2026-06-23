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

export interface StateDetails extends State {
  counted_counties: number;
  counted_population: number;
  counties_list: County[];
}
