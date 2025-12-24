import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-service',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './service.component.html',
  styleUrls: ['./service.component.scss']
})
export class ServiceComponent {

  // ✅ DEFAULT TAB
  activeTab: string = 'college';

  tabs = [
    { key: 'college', label: 'College' },
    { key: 'corporate', label: 'Corporate' },
    { key: 'consulting', label: 'Consulting' },
    { key: 'staffing', label: 'Staffing' },
    { key: 'testing', label: 'Testing' },
    { key: 'career', label: 'Career Counseling' }
  ];

  setTab(tab: string) {
    this.activeTab = tab;
  }
}
