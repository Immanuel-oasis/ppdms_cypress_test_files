describe('ROLE CREATION TEST', () => {
  // login as admin and create a session
  before(() => {
    cy.login(credentials.superAdmin.username, credentials.superAdmin.password)
  })

  // Enter role permission to be selected in the table 
  // available permission categories are: 'Settings Management' | 'Reports & Analytics' | 'User Management' | 'Role Management'
  // available permissions are: 'skip' | 'view' | 'create' | 'edit' | 'approve' | 'delete' | 'all'
  const selectedPermissions: Partial<Record<TableRow, Role[]>> = {
    'Settings Management': ['view'],
    'Reports & Analytics': ['view'],
    'User Management': ['view', 'create', 'edit', 'approve', 'delete', 'all'],
    'Role Management': ['view', 'create', 'edit', 'approve', 'delete', 'all'],
  }


  it('CREATES A NEW ADMIN ROLE', () => {
    cy.visit('/user/dashboard')
    // navigate to role management
    cy.contains('Role Management')
      .click({ force: true })
    // click the create role button
    cy.contains('Create Role')
      .click()
    // fill the role name
    cy.get('[formcontrolname="name"]')
      .type(("Some Role").toUpperCase())
    // fill the role description
    cy.get('[formcontrolname="description"]')
      .type('This is the admin role')
    // assign permissions to the role
    cy.selectRolePermission(selectedPermissions)
    //click the add role button
    cy.contains('Add Role')
      .click()
  })


})