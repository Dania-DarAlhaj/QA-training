describe("Form Submission - Invalid Inputs", () => {

  it("Shows error when required fields are empty", () => {
    cy.fillForm("", "", "", "", "")

    cy.get("#firstName").then($input => {
      expect($input[0].validationMessage).to.eq('Please fill out this field.')
    })
    cy.get("#lastName").then($input => {
      expect($input[0].validationMessage).to.eq('Please fill out this field.')
    })
  })

  it("Shows error for invalid email format", () => {
    cy.fillForm("Ali", "Haj", "invalid-email", "Male", "0591234567")

    cy.get("#userEmail").then($input => {
      expect($input[0].validationMessage).to.eq('Please include an "@" in the email address. "invalid-email" is missing an "@".')
    })
  })

  it("Shows error for invalid mobile number", () => {
    cy.fillForm("Ali", "Haj", "ali.haj@example.com", "Male", "abc")

    cy.get("#userNumber").then($input => {
      expect($input[0].validationMessage).to.eq('Please match the requested format.')
    })
  })
})
