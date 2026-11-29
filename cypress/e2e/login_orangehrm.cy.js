describe('OrangeHRM Login Feature - Automated Test (12 Test Cases)', () => {
  const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

  beforeEach(() => {
    cy.visit(loginUrl);
  });

  // TC-LOG-001: Login berhasil menggunakan Username dan Password valid
  it('TC-LOG-001 - Login berhasil menggunakan Username dan Password valid', () => {
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/web/index.php/dashboard/index');
    cy.get('h6.oxd-topbar-header-breadcrumb-module').should('have.text', 'Dashboard');
  });

  // TC-LOG-002: Login gagal dengan Username tidak terdaftar dan Password valid
  it('TC-LOG-002 - Login gagal dengan Username tidak terdaftar dan Password valid', () => {
    cy.get('input[name="username"]').type('invaliduser123');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.get('div.oxd-alert--error').should('be.visible');
    cy.get('div.oxd-alert--error').should('contain', 'Invalid credentials');
  });

  // TC-LOG-003: Login gagal dengan Username valid dan Password salah
  it('TC-LOG-003 - Login gagal dengan Username valid dan Password salah', () => {
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('wrongpassword');
    cy.get('button[type="submit"]').click();

    cy.get('div.oxd-alert--error').should('be.visible');
    cy.get('div.oxd-alert--error').should('contain', 'Invalid credentials');
    cy.url().should('include', '/web/index.php/auth/login');
  });

  // TC-LOG-004: Login gagal dengan Username dan Password keduanya salah
  it('TC-LOG-004 - Login gagal dengan Username dan Password keduanya salah', () => {
    cy.get('input[name="username"]').type('salahuser');
    cy.get('input[name="password"]').type('salahpass');
    cy.get('button[type="submit"]').click();

    cy.get('div.oxd-alert--error').should('be.visible');
    cy.get('div.oxd-alert--error').should('contain', 'Invalid credentials');
    cy.get('input[name="password"]').should('have.value', '');
  });

  // TC-LOG-005: Login gagal ketika field Username dikosongkan
  it('TC-LOG-005 - Login gagal ketika field Username dikosongkan', () => {
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.get('span.oxd-input-field-error-message').should('be.visible');
    cy.get('span.oxd-input-field-error-message').should('have.text', 'Required');
    cy.get('input[name="username"]').should('have.class', 'oxd-input--error');
  });

  // TC-LOG-006: Login gagal ketika field Password dikosongkan
  it('TC-LOG-006 - Login gagal ketika field Password dikosongkan', () => {
    cy.get('input[name="username"]').type('Admin');
    cy.get('button[type="submit"]').click();

    cy.get('span.oxd-input-field-error-message').should('be.visible');
    cy.get('span.oxd-input-field-error-message').should('have.text', 'Required');
    cy.get('input[name="password"]').should('have.class', 'oxd-input--error');
  });

  // TC-LOG-007: Login gagal ketika kedua field Username dan Password dikosongkan
  it('TC-LOG-007 - Login gagal ketika kedua field Username dan Password dikosongkan', () => {
    cy.get('button[type="submit"]').click();

    cy.get('span.oxd-input-field-error-message').should('have.length', 2);
    cy.get('span.oxd-input-field-error-message').eq(0).should('have.text', 'Required');
    cy.get('span.oxd-input-field-error-message').eq(1).should('have.text', 'Required');
  });

  // TC-LOG-008: Validasi case sensitivity pada field Password (huruf kapital semua)
  it('TC-LOG-008 - Validasi case sensitivity pada field Password', () => {
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('ADMIN123');
    cy.get('button[type="submit"]').click();

    cy.get('div.oxd-alert--error').should('be.visible');
    cy.get('div.oxd-alert--error').should('contain', 'Invalid credentials');
  });

  // TC-LOG-009: Validasi case insensitivity pada field Username (huruf kecil semua)
  it('TC-LOG-009 - Validasi case insensitivity pada field Username', () => {
    cy.get('input[name="username"]').type('admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/web/index.php/dashboard/index');
    cy.get('h6.oxd-topbar-header-breadcrumb-module').should('have.text', 'Dashboard');
  });

  // TC-LOG-010: Validasi masking karakter pada input field Password
  it('TC-LOG-010 - Validasi masking karakter pada input field Password', () => {
    cy.get('input[name="password"]').type('secretpassword');

    cy.get('input[name="password"]').should('have.attr', 'type', 'password');
    cy.get('input[name="password"]').should('have.value', 'secretpassword');
  });

  // TC-LOG-011: Navigasi ke halaman Reset Password melalui tautan "Forgot your password?"
  it('TC-LOG-011 - Navigasi ke halaman Reset Password melalui tautan Forgot your password', () => {
    cy.get('p.orangehrm-login-forgot-header').click();

    cy.url().should('include', '/web/index.php/auth/requestPasswordResetCode');
    cy.get('h6.orangehrm-forgot-password-title').should('contain', 'Reset Password');
    cy.get('input[name="username"]').should('be.visible');
  });

  // TC-LOG-012: Validasi Logout dan pencegahan akses kembali via tombol Back browser
  it('TC-LOG-012 - Validasi Logout dan pencegahan akses kembali via tombol Back browser', () => {
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/web/index.php/dashboard/index');

    cy.get('li.oxd-userdropdown').click();
    cy.contains('a.oxd-userdropdown-link', 'Logout').click();

    cy.url().should('include', '/web/index.php/auth/login');
    cy.go('back');
    cy.url().should('include', '/web/index.php/auth/login');
    cy.get('h5.orangehrm-login-title').should('have.text', 'Login');
  });
});