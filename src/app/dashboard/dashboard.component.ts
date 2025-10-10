import { Component, OnInit } from '@angular/core';
import { HeroService } from '../hero.service';
import { Hero } from '../hero';
import { combineLatest, map, Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  heroes: Hero[] = [];
  heroes$!: Observable<Hero[]>;

  constructor(private heroService: HeroService) {}

  ngOnInit(): void {
    this.getHeroes();
  }

  getHeroes(): void {
    // combineLatest example: комбинирует данные из разных источников
    this.heroes$ = combineLatest([
      this.heroService.getHeroes(),
      this.heroService.getHeroes(), // симуляция второго источника
    ]).pipe(
      // Берем данные из первого источника и ограничиваем до 4 элементов
      map(([heroes1, heroes2]) => heroes1.slice(1, 5))
    );

    this.heroes$.subscribe((heroes) => (this.heroes = heroes));
  }
}
