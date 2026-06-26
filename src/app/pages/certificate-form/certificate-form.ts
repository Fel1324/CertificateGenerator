import { Component, ViewChild } from '@angular/core';
import { SecondaryButton } from "../../components/secondary-button/secondary-button";
import { PrimaryButton } from "../../components/primary-button/primary-button";
import { FormsModule, NgForm, NgModel } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { Certificate } from '../../interfaces/certificate';
import { Certificate as CertificateService } from '../../services/certificate';
import {v4 as uuidv4} from 'uuid';
import { Router } from '@angular/router';

@Component({
  selector: 'app-certificate-form',
  imports: [SecondaryButton, PrimaryButton, FormsModule, CommonModule],
  templateUrl: './certificate-form.html',
  styleUrl: './certificate-form.css',
})
export class CertificateForm {
  constructor(private certificateService: CertificateService, private route: Router){}

  certificate: Certificate = {
    id: "",
    name: "",
    activities: [],
    emissionDate: ""
  }
  activity: string = "";

  validateValue(control: NgModel) {
    return control.invalid && control.touched
  }

  validateForm() {
    return this.certificate.activities.length > 0 && this.certificate.name.trim().length > 0;
  }

  addActivity() {
    if(this.activity.length === 0) return;

    this.certificate.activities.push(this.activity);
    this.activity = '';
  }

  deleteActivity(index: number) {
    this.certificate.activities.splice(index, 1);
  }

  submit() {
    if(!this.validateForm()) return;

    this.certificate.emissionDate = this.handleCurrentDate();
    this.certificate.id = uuidv4()
    this.certificateService.addCertificate(this.certificate);

    this.route.navigate(['/certificado', this.certificate.id]);
  }

  handleCurrentDate() {
    const currentDate = new Date();
    const day = String(currentDate.getDate()).padStart(2, '0');
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const year = currentDate.getFullYear();

    const formattedDate = `${day}/${month}/${year}`;
    return formattedDate;
  }
}
