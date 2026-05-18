const FREE_TO_GAME_API =
  'https://www.freetogame.com/api/games?category=shooter';

exports.handler = async (event) => {
  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      headers: { Allow: 'GET' },
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const response = await fetch(FREE_TO_GAME_API, {
      headers: { Accept: 'application/json' },
    });
    const body = await response.text();

    return {
      statusCode: response.status,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=3600',
        'Content-Type': 'application/json',
      },
      body,
    };
  } catch (error) {
    console.error('Unable to fetch games from FreeToGame', error);

    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Unable to load games' }),
    };
  }
};
