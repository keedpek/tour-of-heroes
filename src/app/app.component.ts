import { Component, inject } from '@angular/core';
import { HeroService } from './hero.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  private heroService = inject(HeroService);
  title = 'Tour of Heroes';

  test() {
    forkJoin({
      heroes: this.heroService.getHeroes(),
      hero1: this.heroService.getHero(13),
      hero2: this.heroService.getHero(2),
    }).subscribe((result) => {
      console.log('All requests completed:', result);
    });
  }
}
