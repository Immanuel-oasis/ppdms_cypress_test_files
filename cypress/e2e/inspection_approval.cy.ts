describe('INPSECTION FLOW TEST', () => {
  // login as inspector (super admin)
  before(() => {
    cy.login(credentials.superAdmin.username, credentials.superAdmin.password)
  })

  // Queries the inspection
  it('QUERIES INSPECTED APPLICATIONS', () => {
    cy.visit('admin/dashboard')
    // navigate to approval page
    cy.contains('span', 'Approval')
      .click({ force: true })
    // click the inspect button
    cy.get('.app-button-action')
      .click()
    // click the query button
    cy.contains('button', 'Query')
      .click()
    // enter a comment for the query
    cy.get('[formcontrolname="comment"]')
      .type('Some reason for Query')
    // click the submit button
    cy.get('[type="submit"]')
      .should('be.enabled')
      .click()
  })

  // Approves the inspection
  it.only('APPROVES INSPECTED APPLICATIONS', () => {
    cy.visit('admin/dashboard')
    // navigate to approval page
    cy.contains('span', 'Approval')
      .click({ force: true })
    // click the inspect button
    cy.get('.app-button-action')
      .click()
    // click the compare inspected
    cy.contains('p', 'Compare Inspected Application')
      .click({ force: true })
    cy.contains('button', 'Approve')
      .click()
    cy.contains('h2', 'Successful')
      .should('be.visible')
  })

})