export type QueryParams = [string, string][];

export const apiGet = async (endPoint: string, params: QueryParams): Promise<any> => {
    const filtered = params.filter(([key, value]) => key !== '' && value !== '');
    const param = filtered.length > 0 ? '?' + filtered.map(([key, value]) => `${key}=${value}`).join('&') : '';
    const url = `${process.env.REACT_APP_ZIP_API_BASE_URL}${endPoint}${param}`;
    const res = await fetch(url, {
        method: 'GET',
        // mode: 'cors',
        // credentials: 'include',
        headers: {
            accept: 'application/json'
        }
    });
    return await res.json();
};