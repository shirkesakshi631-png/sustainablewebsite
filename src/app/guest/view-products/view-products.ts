import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-view-products',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './view-products.html',
  styleUrl: './view-products.css'
})
export class ViewProducts { }