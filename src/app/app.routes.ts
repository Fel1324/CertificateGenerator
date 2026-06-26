import { Routes } from '@angular/router';
import { Certificates } from './pages/certificates/certificates';
import { CertificateForm } from './pages/certificate-form/certificate-form';
import { Certificate } from './pages/certificate/certificate';

export const routes: Routes = [
  {
    path: "",
    component: Certificates
  },
  {
    path: "certificado/novo",
    component: CertificateForm
  },
  {
    path: "certificado/:id",
    component: Certificate
  },
];
