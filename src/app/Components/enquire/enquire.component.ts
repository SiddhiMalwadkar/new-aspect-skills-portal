import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-enquire',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './enquire.component.html',
  styleUrls: ['./enquire.component.scss']
})
export class EnquireComponent {

  submitted = false;

  enquiryForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],   // ✅ email validation
    mobile: ['', Validators.required],
    course: ['', Validators.required],
    mode: ['', Validators.required],
    batch: ['', Validators.required],
    message: ['']
  });

  constructor(private fb: FormBuilder) {}

  onSubmit() {
    if (this.enquiryForm.invalid) {
      this.enquiryForm.markAllAsTouched(); // 👈 THIS shows alerts
      return;
    }
    this.submitted = true;
  }
}
