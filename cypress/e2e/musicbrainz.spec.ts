describe('MusicBrainz Integration', () => {
  it('should search for artists', () => {
    cy.visit('/musicbrainz/search');
    cy.get('input[placeholder="Search"]').type('The Beatles');
    cy.get('button[type="submit"]').click();
    
    cy.get('.search-results').should('have.length.gte', 1);
  });
  
  it('should browse related releases', () => {
    cy.visit('/musicbrainz/browse');
    cy.get('input[placeholder="Entity ID"]').type('be8d698f-865d-411c-996f-73999d623966');
    cy.get('button[type="submit"]').click();
    
    cy.get('.related-releases').should('have.length.gte', 1);
  });
  
  it('should upload data to MusicBrainz', () => {
    cy.visit('/musicbrainz/upload');
    cy.get('textarea[placeholder="Release data"]').type(JSON.stringify({
      title: 'Abbey Road',
      artist: 'The Beatles',
      date: '1969-10-26'
    }));
    
    cy.get('button[type="submit"]').click();
    cy.get('.upload-status').should('contain', 'Success');
  });
});