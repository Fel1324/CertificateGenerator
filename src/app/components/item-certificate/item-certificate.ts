import { Component, Input } from '@angular/core';
import { SecondaryButton } from "../secondary-button/secondary-button";
import { Router } from "@angular/router";

@Component({
  selector: 'app-item-certificate',
  imports: [SecondaryButton],
  templateUrl: './item-certificate.html',
  styleUrl: './item-certificate.css',
})
export class ItemCertificado {
  @Input() studentName: string = '';
  @Input() emissionDate: string = '';
  @Input() id: string | undefined;
  constructor(private router: Router) { }

  redirectsCertificate() {
    this.router.navigate(["/certificado", this.id])
  }
}
