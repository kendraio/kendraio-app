export class MusicBrainzAPI {
  private baseUrl = 'https://musicbrainz.org/ws/2';
  
  async search({ query, type, limit = 10, offset = 0 }) {
    const response = await fetch(`${this.baseUrl}/${type}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      params: {
        query,
        limit,
        offset
      }
    });
    
    if (!response.ok) {
      throw new Error(`MusicBrainz search failed: ${response.statusText}`);
    }
    
    return await response.json();
  }
  
  async submit({ type, data }) {
    const response = await fetch(`${this.baseUrl}/${type}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      throw new Error(`MusicBrainz submission failed: ${response.statusText}`);
    }
    
    return await response.json();
  }
}