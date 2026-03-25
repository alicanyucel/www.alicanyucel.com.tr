import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CvDataService, EducationItem } from '../cv-data.service';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss'
})
export class EducationComponent implements OnInit {
  educations: EducationItem[] = [];

  constructor(private cvData: CvDataService) {}

  ngOnInit() {
    this.educations = this.cvData.getEducation();
  }
}
