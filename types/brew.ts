export interface Brew {
  name: string;
  origin: string;
  roast: string;
  taste_profile: string[];
  image: string;
}

export interface BrewsResponse {
  total: number;
  brews: Brew[];
}