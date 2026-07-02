describe('USER DASHBOARD TEST', () => {
  beforeEach(() => {
    cy.login(credentials.company.email, credentials.company.password)
  })

  it('CHECKS IF USER IS SUCCESSFULLY ROUTED TO DASHBOARD AFTER LOGIN', () => {
    cy.visit('/user/dashboard')

    cy.url().should('contain', 'dashboard', { timeout: 180000 })
  })

  it.only('CREATES A NEW APPLICATION', () => {
    cy.visit('/user/dashboard')

    cy.get('.gap-2 > [ng-reflect-router-link="/user/applications"]', { timeout: 30000 })
      .click({ force: true })
    cy.get('[ng-reflect-router-link="new"]')
      .click()

    // // entirely removes the selection app-modal from the DOM to check whether application still works without it.
    // cy.get('app-modal', { timeout: 30000 })
    //   .invoke('css', 'visibility', 'hidden')

    // check all items applicant requirement checklist
    cy.get('app-modal :nth-child(2) :nth-child(2) :nth-child(1) :nth-child(1)', { timeout: 30000 })
      .eq(1)
      .click()
    cy.get('app-modal :nth-child(2) :nth-child(2) :nth-child(1) :nth-child(1)', { timeout: 30000 }).click({ multiple: true })
    // clicks the proceed button
    cy.contains('Proceed')
      .should('be.enabled')
      .click()
    // clicks the Next button
    cy.contains('Next')
      .click({ force: true })
    // type in the user asin
    cy.get('[formcontrolname="asin"]')
      .type(credentials.individual.asin.toString())
    // click the validate button
    cy.contains('Validate')
      .first()
      .should('be.enabled')
      .click()
    // validate the TCC
    cy.get('[formcontrolname="tcc"]', { timeout: 30000 })
      .should('be.enabled')
      .type(`TCC-${credentials.individual.tcc}`)
    cy.get('.form-control .app-button')
      .eq(1)
      .click()
    // click the Next button
    cy.contains('Next', { timeout: 40000 })
      .should('be.enabled')
      .click({ force: true })
    // station name
    cy.get('[formcontrolname="name"]')
      .type('MRS Filling Station')
    // station address 
    cy.get('[formcontrolname="address"]')
      .type('No 1, Oke Aro Street o sshodi')
    // station LGA
    cy.get('[formcontrolname="lga"]', { timeout: 40000 })
      .select(1, { timeout: 40000 })
    // // gps latitude
    cy.get('[formcontrolname="latitude"]')
      .type('6.123456')
    // // gps longitude
    cy.get('[formcontrolname="longitude"]')
      .type('6.123456')
    // year established
    cy.get('[formcontrolname="yearEstablished"]')
      .select('2010')
    // click the Next button
    cy.contains('Next', { timeout: 40000 })
      .should('be.enabled')
      .click()
    // Stations storage capacity
    cy.get('[formcontrolname="capacity"]')
      .type((1000).toString())
    // number of storage tanks
    cy.get('[formcontrolname="numberOfTanks"]')
      .type('50')
    // number of dispensing pumps
    cy.get('[formcontrolname="numberOfPumps"]')
      .type('20')
    // Operational status
    cy.get('[formcontrolname="operationalStatus"]')
      .select(1)
    // product type
    cy.get('.product-type > input')
      .check()
    cy.get('[ng-reflect-name="operatingHours"]')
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
    cy.contains('Set')
      .click({ force: true })
    // click Next
    cy.contains('Next', { timeout: 40000 })
      .should('be.enabled')
      .click()
    // upload files in document
    cy.get('[type=file]').each(($input, index) => {
      cy.wrap($input).selectFile(`cypress/fixtures/screenshot${index}.png`)
    })
    // click next
    cy.contains('Next', { timeout: 40000 })
      .should('be.enabled')
      .click()
    // declaration check box
    cy.get('[type="checkbox"]')
      .first()
      .check()
    // submit application
    cy.contains('Submit Application')
      .click()
    cy.contains('h4', 'Application Submitted Successfully!').should('be.visible')

  })
})