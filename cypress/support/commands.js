// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

/*
Cypress.Commands.add("login", (username, password) => {
  
  cy.visit('https://the-internet.herokuapp.com/login')

  cy.get('#username').type(username)
  cy.get('#password').type(password)

  cy.get('button[type="submit"]').click()
})
*/
//this run only when use the reusable commands 

/*
Cypress.Commands.add("logout", () => {
  cy.contains('Logout').click()
})
*/











Cypress.Commands.add("fillForm", (firstName, lastName, email, gender, mobile) => {
  cy.visit("https://demoqa.com/automation-practice-form")

  cy.get("#firstName").clear().type(firstName)
  cy.get("#lastName").clear().type(lastName)
  cy.get("#userEmail").clear().type(email)

  cy.contains("label", gender).click()

  cy.get("#userNumber").clear().type(mobile)

  cy.get("#submit").click()
})


//last secound 

/*
Cypress.Commands.add("fillFormAndValidate", (firstName, lastName, email, gender, mobile) => {
  cy.visit("https://demoqa.com/automation-practice-form")

  cy.get("#firstName").clear().type(firstName)
  cy.get("#lastName").clear().type(lastName)
  cy.get("#userEmail").clear().type(email)
  cy.contains("label", gender).click()
  cy.get("#userNumber").clear().type(mobile)

  // Submit the form
  cy.get("#submit").click()

  // Validate success message (modal appears)
  cy.get(".modal-content").should("be.visible")
  cy.get("#example-modal-sizes-title-lg")
    .should("contain.text", "Thanks for submitting the form")
})
*/



/*
Cypress.Commands.add("fillForm", (firstName, lastName, email, gender, mobile) => {
  cy.visit("https://demoqa.com/automation-practice-form")

  if(firstName) cy.get("#firstName").clear().type(firstName)
  if(lastName) cy.get("#lastName").clear().type(lastName)
  if(email) cy.get("#userEmail").clear().type(email)
  if(gender) cy.contains("label", gender).click()
  if(mobile) cy.get("#userNumber").clear().type(mobile)

  cy.get("#submit").click()
})
*/