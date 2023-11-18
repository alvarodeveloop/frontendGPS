export interface ICheckValidationCode{
    setIsAbleToSignUp: (param: boolean) => void
    emailValidation : string
    setValidationCode: (param: string) => void
}

export interface IValidationCheckCode{
    code: string
}