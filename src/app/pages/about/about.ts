import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About implements AfterViewInit {
  ngAfterViewInit() {
    const video: HTMLVideoElement | null = document.querySelector('.video video');
    if (video) {
      video.muted = true;
    }
  }
}
