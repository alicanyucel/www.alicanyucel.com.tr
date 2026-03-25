import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CvDataService, ExperienceItem } from '../cv-data.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent implements OnInit {
  experiences: ExperienceItem[] = [];

  constructor(private cvData: CvDataService) {}

  ngOnInit() {
    this.experiences = this.cvData.getExperience();
  }
}
