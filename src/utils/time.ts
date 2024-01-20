/**
 * Function to get the current timestamp through utc timezone
 * @returns { Date }
 */
export const getCurrentDate = (): Date => {
  const timezoneDiff: number = import.meta.env.VITE_DIFF_TIME_VNZLA;
  const currentDate = new Date();
  const utcYear = currentDate.getUTCFullYear();
  const utcMonth = currentDate.getUTCMonth();
  const utcDay = currentDate.getUTCDate();
  const utcHour = currentDate.getUTCHours() - timezoneDiff;
  const utcMinutes = currentDate.getUTCMinutes();
  const utcSeconds = currentDate.getUTCSeconds();
  const utcMiliSeconds = currentDate.getUTCMilliseconds();
    
  const currentDateUtc = new Date(
    utcYear, utcMonth, utcDay, utcHour, utcMinutes, utcSeconds, utcMiliSeconds
  );
  
  return currentDateUtc;
};

/**
   * Funcion para calcular la diferencia entre 2 fechas
   * y devolver el resultado en milisegundos
   * @param { Date } a fecha que se utilizara para la resta
   * @param { Date } b fecha actual
   * @returns { number }
   */
  export const dateDiffInDays = (a: Date, b: Date): number => {
    return b.getTime() - a.getTime(); // Diferencia en milisegundos
  }

  /**
   * Funcion para transformar una fecha en formato de formularios 
   * @param date
   * @returns { string }
   */
  export const getValueDateToForms = (date: Date | string) => {

    if(typeof date === 'string'){
      date = new Date(date);
    }
    
    const day = date.getDate().toString().padStart(2,'0');
    const month = (date.getMonth() + 1).toString().padStart(2,'0');
    const fullYear = date.getFullYear();

    return `${fullYear}-${month}-${day}`;
  }

  /**
   * Funcion para formatear una fecha y mostrarla en una tabla por ejemplo
   * @param { string } date acepta un string de fecha que venga de la db 
   * @returns { string }
   */

  export const getValueDateToDisplay = (date: string) => {
    
    const dateToFormat = new Date(date);
    const day = dateToFormat.getDate().toString().padStart(2,'0');
    const month = (dateToFormat.getMonth() + 1).toString().padStart(2,'0');
    const fullYear = dateToFormat.getFullYear();

    return `${day}-${month}-${fullYear}`;
  }