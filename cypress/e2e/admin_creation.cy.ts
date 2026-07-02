describe('ADMIN CREATION TEST', () => {
  const computedEmail = `immanuel${Date.now()}@mailinator.com`
  // basic test data
  const testData = {
    email: computedEmail,
    roles: ['Admin', 'User', 'Super_Admin'],
  }

  it('should create a new admin user', () => {
    // login as super admin
    cy.login(credentials.superAdmin.username, credentials.superAdmin.password)
    // navigate to dashboard
    cy.visit('/user/dashboard')
    // navigate to the User Management page on Navbar
    cy.contains('span', 'User Management')
      .click({ force: true })
    // click the Create user button
    cy.contains('Create User')
      .click()
    // enter first name
    cy.get('[formcontrolname="firstName"]')
      .type('John')
    // enter last name
    cy.get('[formcontrolname="lastName"]')
      .type('Doe')
    // enter email
    cy.get('[formcontrolname="email"]')
      .type(testData.email)
    // enter roles
    cy.wrap<string[]>(testData.roles).each((role: string) => {
      cy.get('[role="combobox"]')
        .type(role)
      cy.get('.ng-option')
        .first()
        .click()
    })
    // click the Add User button
    cy.contains('Add User')
      .click()
    cy.contains('.ajs-message', 'Successfully created user')
      .should('be.visible')
    // append the email to the list of emails
    credentials.users.email.push(testData.email)

  })

  it.only('LOGIN AS NEWLY CREATED ADMIN USER', () => {
    // visit the forgot password page
    cy.visit('/auth/forgot-password')
    // enter the email in the email field
    cy.get('[formcontrolname="email"]')
      .type(credentials.users.email.at(-1) ?? "")
    // click on the confirm button
    cy.contains('button', 'Confirm')
      .click()
    // wait to see the confirmation prompt
    cy.contains('.ajs-message', 'if the account exists, a reset email has been sent', { timeout: 60000 })
      .should('be.visible')
    // go to login page
    cy.visit('/login')
    // Wait for user to get password from email
    cy.loginWithOnlyEmail(credentials.users.email.at(-1) ?? "")
    // navigate to dashboard
    cy.visit('/user/dashboard')
  })
})