import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';   // ✅ REQUIRED for *ngFor

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],   // ✅ ADD CommonModule
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
  
})
export class HomeComponent {

  courses = [
    { title: 'x-Pro Full Stack Dev with AI', img: 'assets/courses/x-Pro-Full Stack Dev with AI.png', link: '/xpro'  },
    { title: 'testPro – Automation Testing', img: 'assets/courses/testPro-Automation Testing.png', link: '/testpro' },
    { title: 'Java Full Stack – Master (6 Months)', img: 'assets/courses/Java Full Stack-Master Diploma(6 Months).png', link: '/masterjavafullstack' },
    { title: '.Net Full Stack – Master (6 Months)', img: 'assets/courses/.Net Full Stack-Master Diploma(6 Months).png', link: '/masterdotnetfullstack' },
    { title: 'Software Testing – Master (6 Months)', img: 'assets/course/Software Testing-Master Diploma(6 Months).png', link: '/softwaretesting' },
    { title: 'P-DAC – Master (6 Months)', img: 'assets/courses/P-DAC-Master Diploma(6 Months).png.png', link: '/pdac' },

    { title: 'Python Full Stack – Advanced (4 Months)', img: 'assets/courses/Python Full Stack-Advanced Diploma(4 Months).jpg', link: '/pythonfullstack' },
    { title: 'Java Full Stack – Advanced (4 Months)', img: 'assets/courses/Java Full Stack-Advanced Diploma(4 Months).png', link: '/javafullstack' },
    { title: '.Net Full Stack – Advanced (4 Months)', img: 'assets/courses/Dot Net Full Stack-Advanced Diploma(4 Months).jpg', link: '/dotnet' },
    { title: 'UI/UX Design – Diploma (2 Months)', img: 'assets/courses/UIUX Design-Diploma(2 Months).jpg', link: '/uiuxdesign' },
    { title: 'Data Science – Diploma (2 Months)', img: 'assets/courses/Data Science-Diploma(2 Months).jpg', link: '/datascience' },
    { title: 'PHP – Diploma (2 Months)', img: 'assets/courses/PHP-Diploma(2 Months).webp', link: '/php' },

    { title: 'Salesforce (2 Months)', img: 'assets/courses/Salesforce(2 Months).png', link: '/salesforce' },
    { title: 'C / C++ – Short Term', img: 'assets/courses/CC++-Short Term Courses.png', link: '/cc' },
    { title: 'Core Java – Short Term', img: 'assets/courses/Core Java-Short Term Courses.png', link: '/corejava' },
    { title: 'HTML / CSS / Bootstrap', img: 'assets/courses/HTMLCSSBootstrap-Short Term Courses.jpg', link: '/htmlcssbootstrap' },
    { title: 'Angular / React', img: 'assets/courses/AngularReact-Short Term Courses.png', link: '/angularreact' },
    { title: 'Power BI', img: 'assets/courses/PowerBI-Short Term Courses.jpg', link: '/powerbi' }
  ];

}
