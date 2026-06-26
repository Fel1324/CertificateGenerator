import { Component, OnInit } from '@angular/core';
import { ItemCertificado } from "../../components/item-certificate/item-certificate";
import { SecondaryButton } from "../../components/secondary-button/secondary-button";
import { RouterLink } from '@angular/router';
import { Certificate as certficateService } from '../../services/certificate';
import { Certificate } from '../../interfaces/certificate';

@Component({
  selector: 'app-certificates',
  imports: [ItemCertificado, SecondaryButton, RouterLink],
  templateUrl: './certificates.html',
  styleUrl: './certificates.css',
})
export class Certificates implements OnInit {
  certificates: Certificate[] = [];

  constructor(private certficateService: certficateService) {}

  ngOnInit(): void {
    this.certificates = this.certficateService.certificates;
  }
}
