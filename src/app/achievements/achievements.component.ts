import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CvDataService, Achievement } from '../cv-data.service';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './achievements.component.html',
  styleUrl: './achievements.component.scss'
})
export class AchievementsComponent implements OnInit {
  achievements: Achievement[] = [];

  constructor(private cvData: CvDataService) {}

  ngOnInit() {
    this.achievements = this.cvData.getAchievements();
  }
}
