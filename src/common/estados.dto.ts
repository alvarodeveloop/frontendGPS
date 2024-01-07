export interface IEstadosResult {
  id_estado: number;
  estado: string;
  municipios: IMunicipioResult[];
}

export interface IMunicipioResult {
  id_municipio: number;
  municipio: string;
}