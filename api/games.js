const FREE_TO_GAME_API =
  'https://www.freetogame.com/api/games?category=shooter';

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    response.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const apiResponse = await fetch(FREE_TO_GAME_API, {
      headers: { Accept: 'application/json' },
    });
    const body = await apiResponse.text();

    response.setHeader('Access-Control-Allow-Origin', '*');
    response.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    response.setHeader('Content-Type', 'application/json');
    response.status(apiResponse.status).send(body);
  } catch (error) {
    console.error('Unable to fetch games from FreeToGame', error);
    response.status(502).json({ error: 'Unable to load games' });
  }
}
