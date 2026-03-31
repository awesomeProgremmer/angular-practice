import { Component, OnDestroy, OnInit } from '@angular/core';
import { BehaviorSubject, filter, map, Observable, Subject, Subscription } from 'rxjs';

@Component({
  selector: 'app-live-search',
  standalone:true,
  imports: [],
  templateUrl: './live-search.component.html',
  styleUrl: './live-search.component.css'
})
export class LiveSearchComponent implements OnInit, OnDestroy {

  private subscription!: Subscription;
  

ngOnInit(){
  const   myObservable$ = new Observable<number> ( (observer)=>{
    observer.next(1);
    observer.next(2);
    observer.next(3),
    observer.next(4),
    observer.next(5),

    observer.complete();

  });

  this.subscription =

  myObservable$.pipe(
    filter(val => val > 2),
    map(val => val *10)
  )
  .subscribe({

      next: (value) => console.log('Got',value),
      error: (err) => console.log('Error:',err),
      complete: () => console.log('done')

  } ); 

  // phase2
  const mysubject$ = new Subject<String> ();

   mysubject$.subscribe({

    next: (val) => console.log('subscriber 1 got:', val)

   });


   mysubject$.subscribe({
    next: (val) => console.log('subscribe 2 got', val)
   });

mysubject$.next('Hello');
mysubject$.next('world');
mysubject$.complete();

const myBehavior$ = new BehaviorSubject<string>('intial vlue');

myBehavior$.subscribe({
  next: (val) => console.log('B Subscriber 1 got:', val)
});

myBehavior$.next('Second value');
myBehavior$.next('Third value');

// Subscriber 2 — subscribes LATE
myBehavior$.subscribe({
  next: (val) => console.log('B Subscriber 2 got:', val)
});

myBehavior$.next('Fourth value');

}






ngOnDestroy(){
  this.subscription.unsubscribe();
    console.log('unsubscribe no memory leak')
}

}
