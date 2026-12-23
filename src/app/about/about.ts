
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-about',
  imports: [RouterLink, Header, Footer],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

}
