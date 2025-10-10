// rxjs implemented: switchMap, exhaustMap, debounceTime, throttleTime, distinctUntilChanged, filter
import { Component, OnInit } from '@angular/core';
import {
  debounceTime,
  distinctUntilChanged,
  exhaustMap,
  filter,
  Observable,
  Subject,
  switchMap,
  tap,
  throttleTime,
} from 'rxjs';
import { Hero } from '../hero';
import { HeroService } from '../hero.service';

@Component({
  selector: 'app-hero-search',
  templateUrl: './hero-search.component.html',
  styleUrl: './hero-search.component.css',
})
export class HeroSearchComponent implements OnInit {
  heroes$!: Observable<Hero[]>;
  private searchTerms = new Subject<string>();

  constructor(private heroService: HeroService) {}

  search(term: string): void {
    this.searchTerms.next(term);
  }

  ngOnInit(): void {
    this.heroes$ = this.searchTerms.pipe(
      debounceTime(300), // применяет изменения через 300 миллисекунд если нет новых изменений
      //throttleTime(3000), // игнорирует изменения в течение 3 секунд после принятых
      distinctUntilChanged(),
      filter((term: string) => !term.toLowerCase().includes('dr')),

      // switchMap завершает текущий запрос и начинает новый
      switchMap((term: string) => this.heroService.searchHeroes(term))

      // exhaustMap игнорирует новые запросы пока текущий не завершится
      // exhaustMap((term: string) => this.heroService.searchHeroes(term))
    );
  }
}
