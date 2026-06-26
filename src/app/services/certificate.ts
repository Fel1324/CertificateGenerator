import { Injectable } from '@angular/core';
import { Certificate as CertificateInterface } from '../interfaces/certificate';

@Injectable({
  providedIn: 'root',
})
export class Certificate {
  certificates: CertificateInterface[] = [];

  addCertificate(certificate: CertificateInterface) {
    this.certificates.unshift({...certificate});
    localStorage.setItem('certificates', JSON.stringify(this.certificates));
  }
}
