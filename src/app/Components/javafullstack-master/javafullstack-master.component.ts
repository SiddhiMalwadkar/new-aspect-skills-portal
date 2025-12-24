import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
 

@Component({
  selector: 'app-javafullstack-master',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './javafullstack-master.component.html',
  styleUrl: './javafullstack-master.component.scss'
})
export class JavafullstackMasterComponent {
formVisible = false;
  formSubmitted = false;

  formData = {
    name: '',
    mobile: '',
    email: '',
    course: ''
  };

  // Show the form when user clicks Enquire Now
  showForm() {
    this.formVisible = true;

    // Smooth scroll to form
    setTimeout(() => {
      const section = document.querySelector('.enquiry-form');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  }

  // Form Submit Logic
  submitForm() {
    console.log("Form Submitted:", this.formData);

    this.formSubmitted = true;

    // Reset form after 3 seconds
    setTimeout(() => {
      this.formSubmitted = false;
    }, 3000);

    // OPTIONAL: Reset form fields
    this.formData = {
      name: '',
      mobile: '',
      email: '',
      course: ''
    };
  }
}

