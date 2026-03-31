import { Component, OnInit } from '@angular/core';
import { debounceTime, delay, distinctUntilChanged, filter, map, of, Subject, switchMap } from 'rxjs';

@Component({
  selector: 'app-operator-demo',
  imports: [],
  templateUrl: './operator-demo.component.html',
  styleUrl: './operator-demo.component.css'
})
export class OperatorDemoComponent implements OnInit{


  ngOnInit(){
    // filter
    of(1,2,3,4,5).pipe(
      filter( val => val > 3)
    ).subscribe({
      next: (val) => console.log('filter:', val)

    });


    of(1,2,3).pipe(
      map(val => val *100)
    ).subscribe({
      next: val => console.log('map', val)
    })

    const searchInput$= new Subject<string> ();

    searchInput$.pipe(
        debounceTime(1000)
    ).subscribe({
      next: val => console.log('debounce:', val)

    });

    
    searchInput$.next('k');
    searchInput$.next('ku');
    searchInput$.next('kun');
    searchInput$.next('kunt');
    searchInput$.next('kuntal');

  const search$ = new Subject<string>();
     search$.pipe(
      distinctUntilChanged()
    ).subscribe({
      next: (val) => console.log('distinct:', val)
    });

    search$.next('kuntal');
    search$.next('kuntal');  // ← ignored, same value
    search$.next('kuntal');  // ← ignored, same value
    search$.next('ajay');    // ← different, passes!


     // Opera tor 5 — switchMap()
      const click$ = new Subject<string>();
  click$.pipe(
      switchMap(val => of('Result for: ' + val).pipe(delay(500)))
    ).subscribe({
      next: (val) => console.log('switchMap:', val)
    });

    click$.next('search 1');  // ← cancelled immediately!
    click$.next('search 2');  // ← cancelled immediately!
    click$.next('search 3');  // ← only this completes!

  }

}
