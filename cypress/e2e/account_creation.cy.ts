describe('USER ACCOUNT CREATION AND LOGIN TEST', () => {
  it('SIGN UP FAILS WITH INVALID CREDENTIALS', () => {
    cy.visit('/auth/signup')
    cy.get('[type=text]')
      .type(credentials.company.asin.toString())
    cy.intercept('/auth/signup?step=**').as('signup')
    cy.contains('Validate')
      .should('be.enabled')
      .click()
    cy.wait(5000)
    // checks if changing the asin to a different value would still allow the user to proceed to the next step
    cy.get('[formcontrolname="asin"]')
      .clear()
      .type(credentials.individual.asin.toString())
    cy.contains('Validate', { timeout: 3000 })
      .should('be.enabled')
      .click()
    //password
    cy.get('[formcontrolname="password"]')
      .type(credentials.individual.asin.toString())
    cy.get('[formcontrolname="confirmPassword"]')
      .type(credentials.individual.asin.toString())
    cy.contains('Sign Up')
      .should('be.enabled')
      .click()
    cy.contains('.ajs-message', '"password', { timeout: 5000 }).should('be.visible')
  })

  it('SIGN UP SUCCESSFULLY', () => {
    cy.visit('/auth/signup')
    // input company asin
    cy.get('[type=text]')
      .type(credentials.company.asin.toString())
    cy.contains('Validate')
      .should('be.enabled')
      .click()
    //password
    cy.get('[formcontrolname="password"]')
      .type(credentials.company.password)
    cy.get('[formcontrolname="confirmPassword"]')
      .type(credentials.company.password)
    cy.contains('Sign Up')
      .should('be.enabled', { timeout: 30000 })
      .click()
    cy.url().should('include', 'login', { timeout: 180000 })
  })

  it('LOGIN SUCCESSFULLY', () => {
    cy.visit('/auth/login')
    // sign in with new email and password
    cy.loginWithOnlyEmail(credentials.company.email)
    //select the email input
    cy.get('[formcontrolname="email"]')
      .type(credentials.company.email)
    //select the password input
    cy.get('[formcontrolname="password"]')
      .type(credentials.company.password)
    // click the Sign In button
    cy.get('[type=submit]')
      .should('be.enabled')
      .click()
    //check for Login successful message
    cy.contains('.ajs-message', 'Login successful', { timeout: 5000 }).should('be.visible')
  })
})