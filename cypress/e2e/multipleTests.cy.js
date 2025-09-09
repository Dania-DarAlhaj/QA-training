describe('Using Custom Login Command in Multiple Tests', () => {
  beforeEach(() => {
  
    cy.login('tomsmith', 'SuperSecretPassword!')
  })

  it('Shows success message after login', () => {
    cy.contains('You logged into a secure area!').should('be.visible')
  })

  it('Allows user to logout', () => {
    cy.contains('Logout').click()
    cy.contains('You logged out of the secure area!').should('be.visible')
  })

  it('Keeps user inside secure area before logout', () => {
    cy.url().should('include', '/secure')
    cy.contains('Secure Area').should('be.visible')
  })
})
