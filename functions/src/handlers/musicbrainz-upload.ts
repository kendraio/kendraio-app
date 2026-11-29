import { APIGatewayProxyHandler } from 'aws-lambda';
import { MusicBrainzAPI } from 'musicbrainz-api';

export const upload: APIGatewayProxyHandler = async (event) => {
  try {
    const { entityType, data } = JSON.parse(event.body || '{}');
    
    const mbApi = new MusicBrainzAPI();
    const result = await mbApi.submit({
      type: entityType,
      data: data
    });
    
    return {
      statusCode: 201,
      body: JSON.stringify(result)
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};