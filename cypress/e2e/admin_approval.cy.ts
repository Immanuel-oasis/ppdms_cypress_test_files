describe('ADMIN APPROVAL FLOW TEST', () => {
  const inspectionDate = new Date()
  inspectionDate.setDate(inspectionDate.getDate() + 2)

  // login as super admin
  before(() => {
    cy.login(credentials.superAdmin.username, credentials.superAdmin.password)
  })

  it.only('ADMIN CAN APPROVE APPLICATIONS', () => {
    // navigate to the dashboard
    cy.visit('/user/dashboard')
    // click on the Applications button
    cy.contains('span', 'Applications', { timeout: 60000 })
      .click({ force: true })
    // select pending applications option
    cy.contains('div > p', 'Pending Applications', { timeout: 60000 })
      .click()
    // click on the first application in the table
    cy.get('tbody > tr')
      .first()
      .find('[icon="iwwa:option"]')
      .click({ force: true, multiple: true })
    // click on the View button
    cy.contains('View', { timeout: 60000 })
      .click()
    // click on the Approve button
    cy.contains('.app-button', 'Approve', { timeout: 60000 })
      .click({ force: true })
    // select inspection date
    cy.get('[placeholder="dd/mm/yyyy"]')
      .type(inspectionDate.toLocaleDateString(), { force: true })
    // click the continue button
    cy.contains('button', 'Confirm & Continue')
      .click({ force: true })
  })

  it('ADMIN CAN QUERY APPLICATIONS', () => {
    // navigate to the dashboard
    cy.visit('/user/dashboard')
    // click on the Applications button
    cy.contains('span', 'Applications', { timeout: 60000 })
      .click({ force: true })
    // select pending applications option
    cy.contains('div > p', 'Pending Applications', { timeout: 60000 })
      .click()
    // click on the first application in the table
    cy.get('table > tbody > tr')
      .first()
      .find('[icon="iwwa:option"]')
      .click({ force: true, multiple: true })
    // click on the View button
    cy.contains('.flex > p', 'View', { timeout: 60000 })
      .click({ force: true })
    // click on the Approve button
    cy.contains('.app-button', 'Query Application', { timeout: 60000 })
      .click({ force: true })
    // submit a query message
    cy.get('[formcontrolname="comment"]')
      .type('This is a query message', { force: true })
    // click the continue button
    cy.contains('button', 'Confirm & Continue')
      .click({ force: true })
  })
})