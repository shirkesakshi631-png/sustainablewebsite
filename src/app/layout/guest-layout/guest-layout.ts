import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Footer } from '../../guest/footer/footer';

@Component({
  selector: 'app-guest-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Footer],
  templateUrl: './guest-layout.html',
  styleUrl: './guest-layout.css'
})
export class GuestLayout { }