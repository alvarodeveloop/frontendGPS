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