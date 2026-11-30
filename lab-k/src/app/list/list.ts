import {Component, OnInit} from '@angular/core';
import {RouterLink} from '@angular/router';
import {Person} from '../person';
import {PersonLs} from '../person-ls';

@Component({
  selector: 'app-list',
  imports: [
    RouterLink
  ],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit{
  people!: Person[];

  constructor(
    private personLsService: PersonLs,
  ) {
  }

  ngOnInit() {
    this.people= this.personLsService.getAll();
    console.log('Fetched people:', this.people);
  }

  delete(index: number){
    if(confirm("Are you sure?")){
      this.personLsService.deletePerson(index);
      this.people = this.personLsService.getAll();
    }
  }
}
