import LoginPage from '../pages/LoginPage';

describe('OrangeHRM - Login Feature (POM - 8 Test Cases)', () => {
  let loginData;

  before(() => {
    cy.fixture('loginData').then((data) => {
      loginData = data;
    });
  });

  beforeEach(() => {
    LoginPage.interceptLoginRequest();
    LoginPage.visit();
  });

  it('TC-LOG-001 - Login berhasil menggunakan Username dan Password valid', () => {
    LoginPage.login(loginData.validUser.username, loginData.validUser.password);
    LoginPage.verifyLoginSuccess(loginData.messages.dashboardTitle);
  });

  it('TC-LOG-002 - Login gagal dengan Username tidak terdaftar dan Password valid', () => {
    LoginPage.login(loginData.invalidUsername.username, loginData.invalidUsername.password);
    LoginPage.verifyInvalidCredentialsError(loginData.messages.invalidCredentials);
  });

  it('TC-LOG-003 - Login gagal dengan Username valid dan Password salah', () => {
    LoginPage.login(loginData.invalidPassword.username, loginData.invalidPassword.password);
    LoginPage.verifyInvalidCredentialsError(loginData.messages.invalidCredentials);
  });

  it('TC-LOG-004 - Login gagal ketika field Username dikosongkan', () => {
    LoginPage.typePassword(loginData.validUser.password);
    LoginPage.clickLogin();
    LoginPage.verifySingleRequiredError(loginData.messages.required);
  });

  it('TC-LOG-005 - Login gagal ketika field Password dikosongkan', () => {
    LoginPage.typeUsername(loginData.validUser.username);
    LoginPage.clickLogin();
    LoginPage.verifySingleRequiredError(loginData.messages.required);
  });

  it('TC-LOG-006 - Login gagal ketika kedua field Username dan Password dikosongkan', () => {
    LoginPage.clickLogin();
    LoginPage.verifyDoubleRequiredError(loginData.messages.required);
  });

  it('TC-LOG-007 - Validasi case sensitivity pada field Password (huruf kapital semua)', () => {
    LoginPage.login(loginData.upperCasePassword.username, loginData.upperCasePassword.password);
    LoginPage.verifyInvalidCredentialsError(loginData.messages.invalidCredentials);
  });

  it('TC-LOG-008 - Navigasi ke halaman Reset Password melalui tautan Forgot your password', () => {
    LoginPage.clickForgotPassword();
    LoginPage.verifyResetPasswordPage(loginData.messages.resetPasswordTitle);
  });
});
