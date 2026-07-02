describe('PAYMENT TEST', () => {
  // filing station login
  beforeEach(() => {
    cy.login(credentials.company.email, credentials.company.password)
  })

  it('FILING STATION CAN VIEW APPLICATIONS', () => {
    // navigate to the dashboard
    cy.visit('user/dashboard')
    // navigate to my applications
    cy.contains('span', 'My Applications', { timeout: 60000 })
      .click({ force: true })
    cy.get('table > thead > tr > th').each(($header, index) => {
      expect(["Application Id", "Station Name", "Category", "Application Date", "Approval Date", "Payment Date", "Application Status", "Approval Status", "Payment Status", "Action"]).to.includes($header.text().trim())
    })
  })

  it('CAN PAY FOR APPROVED APPLICATIONS', () => {
    // visit users dashboard
    cy.visit('user/dashboard')
    // navigate to my applications
    cy.contains('span', 'My Applications', { timeout: 60000 })
      .click({ force: true })
    // navigate to my applications
    cy.contains('span', 'My Applications', { timeout: 60000 })
      .click({ force: true })
    // click on the first application in the table
    cy.get('tbody > tr')
      .first()
      .find('[icon="iwwa:option"]')
      .first()
      .click({ force: true, multiple: true })
    // click on the View button
    cy.contains('p', 'Make Payment', { timeout: 60000 })
      .click()
    // click the pay now button
    cy.get('.app-button-primary')
      .click()
  })
})