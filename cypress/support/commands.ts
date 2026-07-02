/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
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
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }

export { }

declare global {
  namespace Cypress {
    interface Chainable {
      login(username: string, password: string): Chainable<void>
      getCorporateAsin(): Chainable<any>
      selectRolePermission(selectedPermissions: Partial<Record<string, string[]>>): Chainable<void>
      loginWithOnlyEmail(username: string): Chainable<void>
    }
  }
}

/// use this when the password is already set
Cypress.Commands.add('login', (username, password) => {
  cy.session('loginSession', () => {
    cy.visit('/auth/login', { timeout: 90000 })
    //select the email input
    cy.get('[formcontrolname="email"]')
      .type(username)
    //select the password input
    cy.get('[formcontrolname="password"]')
      .type(password)
    // click the Sign In button
    cy.get('[type=submit]')
      .should('be.enabled')
      .click()
    //wait a bit
    cy.intercept('GET', 'https://ppdmsapp.oasisproducts.ng/api/v1/me').as('dashboard')
    cy.wait('@dashboard', { timeout: 90000 })
    //check for Login successful message
    cy.url().should('contain', 'dashboard', { timeout: 90000 })
  })
})

/// Use this when the user has to input password themselves
Cypress.Commands.add('loginWithOnlyEmail', (username) => {
  cy.session('loginSession', () => {
    cy.visit('/auth/login', { timeout: 90000 })
    //select the email input
    cy.get('[formcontrolname="email"]')
      .type(username)
    // wait for the password to by typed
    cy.get('[type=submit]', { timeout: 180000 })
      .should('be.enabled')
    // wait 5 seconds
    cy.wait(5000)
    // click the submit button
    cy.get('[type=submit]')
      .should('be.enabled')
      .click()
    cy.intercept('GET', 'https://ppdmsapp.oasisproducts.ng/api/v1/me').as('dashboard')
    cy.wait('@dashboard', { timeout: 90000 })
    //check for Login successful message
    cy.url().should('contain', 'dashboard', { timeout: 90000 })
  })
})

Cypress.Commands.add('selectRolePermission', (selectedPermissions: Partial<Record<string, string[]>>) => {
  cy.get('.permission-table > thead > tr > th').then(($headers) => {
    const columnRoles: string[] = [...$headers].map((el) => el.innerText.trim().toLowerCase())
    cy.get('.permission-table > tbody > tr').each(($row) => {
      cy.wrap($row).find('td').first().invoke('text').then((rowLabelRaw) => {
        const rowLabel = rowLabelRaw.trim() as TableRow
        const rolesToSelect = selectedPermissions[rowLabel]

        if (!rolesToSelect) return

        cy.wrap($row).find('td').each(($cell, cellIndex) => {
          if (cellIndex === 0) return

          const columnRole = columnRoles[cellIndex] as Role
          const shouldSelect = rolesToSelect.includes(columnRole)

          cy.wrap($cell).find('[type="checkbox"]').then(($checkbox) => {
            const isChecked = $checkbox.is(':checked')

            if (shouldSelect && !isChecked) {
              cy.wrap($checkbox).check({ force: true })
            } else if (!shouldSelect && isChecked) {
              cy.wrap($checkbox).uncheck({ force: true })
            }
          })
        })
      })
    })
  })
})
