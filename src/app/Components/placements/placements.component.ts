import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-placements',
  standalone: true,
  templateUrl: './placements.component.html',
  styleUrls: ['./placements.component.scss'],
  imports: [RouterOutlet]   // ✅ THIS FIXES THE ERROR
})
export class PlacementsComponent {}
