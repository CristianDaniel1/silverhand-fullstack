export interface FooterLink {
  to: string;
  label: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}
