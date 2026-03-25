import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CvDataService } from '../cv-data.service';
import { ExperienceComponent } from '../experience/experience.component';
import { EducationComponent } from '../education/education.component';
import { AchievementsComponent } from '../achievements/achievements.component';

@Component({
  selector: 'app-right-panel',
  standalone: true,
  imports: [CommonModule, ExperienceComponent, EducationComponent, AchievementsComponent],
  templateUrl: './right-panel.component.html',
  styleUrl: './right-panel.component.scss'
})
export class RightPanelComponent implements OnInit {
  profile: any = {};

  constructor(private cvData: CvDataService) {}

  ngOnInit() {
    this.profile = this.cvData.getProfile();
  }
}
