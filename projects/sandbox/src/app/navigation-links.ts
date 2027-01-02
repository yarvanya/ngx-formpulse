export interface NavigationLink {
  readonly label: string;
  readonly path: string;
  readonly icon: string;
}

export interface NavigationSection {
  readonly title: string;
  readonly links: readonly NavigationLink[];
}

export const NAVIGATION_SECTIONS: readonly NavigationSection[] = [
  {
    title: 'Guide',
    links: [
      {label: 'Home', path: '/', icon: 'home'},
      {label: 'Getting started', path: '/getting-started', icon: 'rocket_launch'}
    ]
  },
  {
    title: 'Validators',
    links: [
      {label: 'fpCardNumber', path: '/validators/card-number', icon: 'credit_card'},
      {label: 'fpEmail', path: '/validators/email', icon: 'alternate_email'},
      {label: 'fpIban', path: '/validators/iban', icon: 'account_balance'},
      {label: 'fpMatch', path: '/validators/match', icon: 'compare_arrows'},
      {label: 'fpMobilePhone', path: '/validators/mobile-phone', icon: 'smartphone'},
      {label: 'fpPassword', path: '/validators/password', icon: 'password'},
      {label: 'fpPostCode', path: '/validators/post-code', icon: 'markunread_mailbox'},
      {label: 'fpRequired', path: '/validators/required', icon: 'asterisk'},
      {label: 'fpUrl', path: '/validators/url', icon: 'link'}
    ]
  }
];
