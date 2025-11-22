export enum ModelType {
  MANUSIA = 'Manusia',
  MANEKIN = 'Manekin',
  TANPA_MODEL = 'Tanpa Model',
  KUSTOM = 'Kustom'
}

export enum Gender {
  PRIA = 'Pria',
  WANITA = 'Wanita'
}

export enum AgeGroup {
  ANAK = 'Anak',
  DEWASA = 'Dewasa',
  KUSTOM = 'Kustom'
}

export enum LocationType {
  INDOOR = 'Indoor',
  OUTDOOR = 'Outdoor'
}

export enum VisualStyle {
  MINIMALIS = 'Minimalis',
  NATURAL = 'Natural',
  SUNSET = 'Sunset',
  URBAN = 'Urban',
  ELEGAN = 'Elegan',
  KUSTOM = 'Kustom'
}

export enum AspectRatio {
  SQUARE = '1:1',
  PORTRAIT = '3:4',
  LANDSCAPE = '16:9'
}

export interface FashionFormData {
  clothingImage: File | null;
  logoImage: File | null;
  modelType: ModelType;
  gender: Gender;
  age: AgeGroup;
  location: LocationType;
  visualStyle: VisualStyle;
  additionalInstructions: string;
  aspectRatio: AspectRatio;
}
