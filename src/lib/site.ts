export const APP_REPO = 'https://github.com/fndiamd/aveska';
export const SERVER_REPO = 'https://github.com/fndiamd/aveska-collector';

/** Link internal yang tetap benar saat situs ada di subfolder GitHub Pages. */
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
