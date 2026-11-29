import { APIGatewayProxyHandler } from 'aws-lambda';
import { MusicBrainzAPI } from 'musicbrainz-api';

export const search: APIGatewayProxyHandler = async (event) => {
  try {
    const { query, entityType } = JSON.parse(event.body || '{}');
    
    const mbApi = new MusicBrainzAPI();
    const results = await mbApi.search({
      query,
      type: entityType,
      limit: 10
    });
    
    return {
      statusCode: 200,
      body: JSON.stringify(results)
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};