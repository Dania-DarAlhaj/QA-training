describe('Custom Login Command Example', () => {
  it('Logs in with valid credentials on external site', () => {
   
    // username: tomsmith
    // password: SuperSecretPassword!
    cy.login('tomsmith', 'SuperSecretPassword!')

    cy.contains('You logged into a secure area!').should('be.visible')
  })
})
