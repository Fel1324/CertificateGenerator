import { Component, OnInit, signal } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { BaseUi } from "./components/base-ui/base-ui";

import { RouterOutlet } from "@angular/router";
import { Certificate } from './services/certificate';

@Component({
  selector: 'app-root',
  imports: [Navbar, BaseUi, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('certificate-generator');
  showNavbar: boolean = true;

  constructor(private certificateService: Certificate){}

  ngOnInit(): void {
    const certificates = localStorage.getItem('certificates');
    this.certificateService.certificates = certificates ? JSON.parse(certificates) : [];
  }
}
