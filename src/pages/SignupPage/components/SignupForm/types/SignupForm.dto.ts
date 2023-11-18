export interface ISignupForm{
    id: string;
    firstName: string;
    middleName: string;
    lastName: string;
    secondLastName: string;
    phone: string;
    email : string;
    birthDate: string;
    cedula: string;
    password: string;
    repeat_password: string;
}

export interface ISignupFormComponent{
    email: string,
    validationCode: string
}