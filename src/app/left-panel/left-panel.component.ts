import { Component, OnInit, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { CvDataService, Contact, Skill, Language } from '../cv-data.service';

@Component({
  selector: 'app-left-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './left-panel.component.html',
  styleUrl: './left-panel.component.scss'
})
export class LeftPanelComponent implements OnInit, AfterViewInit {
  contacts: Contact[] = [];
  skills: Skill[] = [];
  languages: Language[] = [];
  profile: any = {};

  constructor(private cvData: CvDataService, @Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    this.contacts = this.cvData.getContacts();
    this.skills = this.cvData.getSkills();
    this.languages = this.cvData.getLanguages();
    this.profile = this.cvData.getProfile();
  }

  ngAfterViewInit() {
    // Generate QR Code only on browser
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        const qrContainer = document.getElementById('qrcode');
        if (qrContainer && (window as any).QRCode) {
          new (window as any).QRCode(qrContainer, {
            text: "https://github.com/alicanyucel",
            width: 120,
            height: 120,
            colorDark: "#FF7F50",
            colorLight: "#ffffff",
            correctLevel: (window as any).QRCode.CorrectLevel.H
          });
        }
      }, 100);
    }
  }
}
