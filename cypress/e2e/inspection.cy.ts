describe('INPSECTION FLOW TEST', () => {
  // login as inspector (super admin)
  before(() => {
    cy.login(credentials.superAdmin.username, credentials.superAdmin.password)
  })

  // Inspection while selecting No for violation Detected
  it('INSPECTOR CAN INSPECT APPLICATIONS', () => {
    // navigate to dashboard
    cy.visit('admin/dashboard')
    // click on the Inspection button
    cy.contains('span', 'Inspection', { timeout: 60000 })
      .click({ force: true })
    // click on the first application in the table
    cy.contains('.app-button', 'Start Inspection', { timeout: 60000 })
      .first()
      .click()
    // Enter storage capacity
    cy.get('[formcontrolname="capacity"]', { timeout: 40000 })
      .type('45000')
    // enter number of tanks
    cy.get('[formcontrolname="numberOfTanks"]')
      .type('5', { force: true })
    // enter number of pumps
    cy.get('[formcontrolname="numberOfPumps"]')
      .type('5', { force: true })
    // select tank condition
    cy.get('[formcontrolname="tankCondition"]')
      .select('Good', { force: true })
    // select pump condition
    cy.get('[formcontrolname="pumpCondition"]')
      .select('Good', { force: true })
    // select product type verification
    cy.get('.justify-start > .gap-2 > input')
      .check({ force: true })
    // select availability
    cy.get('[formcontrolname="availability"]')
      .select(1, { force: true })
    // select operating hours
    cy.get('[formcontrolname="operationHours"]')
      .click()
    // operationg hours
    cy.get('[role="radio"]').each(($el) => {
      cy.wrap($el).click()
      //click on the up arrow
      cy.get('owl-date-time-timer-box > button')
        .first()
        .click()
    })
    // click the set button
    cy.contains('span', 'Set')
      .click({ force: true })
    // select operational hours
    cy.get('[formcontrolname="operationalStatus"]')
      .select(1, { force: true })
    // check all form compliance
    cy.get('[formarrayname="compliance"] input')
      .check({ force: true })
    // upload images
    cy.get('[type=file]').each(($input, index) => {
      cy.wrap($input).selectFile(`cypress/fixtures/Screenshot${index % 6}.png`)
    })

    // // upload Evidences
    // cy.get('.grid-cols-1  [type=file]').each(($input, index) => {
    //   cy.wrap($input).selectFile(`cypress/fixtures/Screenshot${index % 5}.png`)
    // })

    // enter remark
    cy.get('[formcontrolname="remark"]')
      .type('Some remark')
    // click the Submit Inspection Button
    cy.contains('button', 'Submit Inspection')
      .click({})

  })
})