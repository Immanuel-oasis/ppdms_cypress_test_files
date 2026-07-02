// credentials
// user asins: 16995905859 | 

export const credential = {
  superAdmin: {
    username: 'admin@ppdms.dev',
    password: 'Admin@123'
  },
  admin: {
    username: 'admin1782912444547@mailinator.com',
    password: 'Admin@123'
  },
  company: {
    asin: 16964444432,
    password: 'Password123@p',
    email: 'shedy12345@mailinator.com'
  },
  individual: {
    asin: 17654856491,
    tcc: 646456845,
    password: 'Password123@q',
    email: 'nonso@mailinator.com'
  },
  users: {
    email: [] as string[],
    password: 'Password123@q',
  }
}

declare global {
  var credentials: typeof credential
  type Role = 'skip' | 'view' | 'create' | 'edit' | 'approve' | 'delete' | 'all'
  type TableRow = 'Settings Management' | 'Reports & Analytics' | 'User Management' | 'Role Management'
}