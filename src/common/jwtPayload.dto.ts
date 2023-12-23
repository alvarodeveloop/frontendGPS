export interface ITokenPayload {
  cedula: string;
  email: string;
  info: {
    firstName: string;
    lastName: string;
  };
  iat: number;
  exp: number;
}