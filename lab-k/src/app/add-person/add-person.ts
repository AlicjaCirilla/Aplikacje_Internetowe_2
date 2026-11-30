import {Component, inject, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Person} from '../person';
import {PersonLs} from '../person-ls';
import {Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-add-person',
  imports: [FormsModule, RouterLink],
  templateUrl: './add-person.html',
  styleUrl: './add-person.css',
})
export class AddPerson implements OnInit{
  person: Person={
    address:{}
  }

  constructor(
    private personLsService: PersonLs,
    private  router: Router,
  ) {
  }

  save() {
    this.personLsService.addPerson(this.person);
    this.router.navigate(['/list']);
  }
    ngOnInit(){

    }

}
