export const buildQueryParams = <T extends object>(params: T) => {
    let queryString = '';
    
    Object.keys(params).forEach((key) => {
        queryString+=`${key}=${params[key as keyof T]}&`
    });
    
    return queryString.substring(0, queryString.length - 1);
}