import type {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'FormPulse: typed validators for Angular forms',
    loadComponent: async () => (await import('./pages/home/home-page')).HomePage
  },
  {
    path: 'getting-started',
    title: 'Getting started | FormPulse',
    loadComponent: async () => (await import('./pages/getting-started/getting-started-page')).GettingStartedPage
  },
  {
    path: 'validators/card-number',
    title: 'fpCardNumber | FormPulse',
    loadComponent: async () => (await import('./validators/card-number/card-number-page')).CardNumberPage
  },
  {
    path: 'validators/email',
    title: 'fpEmail | FormPulse',
    loadComponent: async () => (await import('./validators/email/email-page')).EmailPage
  },
  {
    path: 'validators/iban',
    title: 'fpIban | FormPulse',
    loadComponent: async () => (await import('./validators/iban/iban-page')).IbanPage
  },
  {
    path: 'validators/match',
    title: 'fpMatch | FormPulse',
    loadComponent: async () => (await import('./validators/match/match-page')).MatchPage
  },
  {
    path: 'validators/mobile-phone',
    title: 'fpMobilePhone | FormPulse',
    loadComponent: async () => (await import('./validators/mobile-phone/mobile-phone-page')).MobilePhonePage
  },
  {
    path: 'validators/password',
    title: 'fpPassword | FormPulse',
    loadComponent: async () => (await import('./validators/password/password-page')).PasswordPage
  },
  {
    path: 'validators/post-code',
    title: 'fpPostCode | FormPulse',
    loadComponent: async () => (await import('./validators/post-code/post-code-page')).PostCodePage
  },
  {
    path: 'validators/required',
    title: 'fpRequired | FormPulse',
    loadComponent: async () => (await import('./validators/required/required-page')).RequiredPage
  },
  {
    path: 'validators/url',
    title: 'fpUrl | FormPulse',
    loadComponent: async () => (await import('./validators/url/url-page')).UrlPage
  },
  {
    path: '**',
    redirectTo: ''
  }
];
