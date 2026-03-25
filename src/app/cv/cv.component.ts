import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeftPanelComponent } from '../left-panel/left-panel.component';
import { RightPanelComponent } from '../right-panel/right-panel.component';

@Component({
  selector: 'app-cv',
  standalone: true,
  imports: [CommonModule, LeftPanelComponent, RightPanelComponent],
  templateUrl: './cv.component.html',
  styleUrl: './cv.component.scss'
})
export class CvComponent {
  printCV() {
    window.print();
  }

  readCV(id: string) {
    const msg = new SpeechSynthesisUtterance();
    const element = document.getElementById(id);
    if (element) {
      msg.text = element.innerText;
      msg.lang = 'tr-TR';
      window.speechSynthesis.speak(msg);
    }
  }
}
