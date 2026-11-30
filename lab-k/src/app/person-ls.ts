import { Injectable } from '@angular/core';
import {Person} from "./person";

@Injectable({
  providedIn: 'root'
})
export class PersonLs {
  readonly KEY = 'stored-people-data';
  constructor() { }

  public getAll(): Person[] {

    // set response people variable to an empty array
    let PeopleList: Person[]=[];
    // get data from localstorage
    const data= localStorage.getItem((this.KEY))
    // if anything was fetched, parse using JSON.parse() and assign to people
    if (data){
      PeopleList= JSON.parse(data);
    }
    // return all people
    return PeopleList;
  }

  public getPerson(index: number): Person {
    let PeopleList: Person[]=[];
    const data= localStorage.getItem((this.KEY))
    if (data){
      PeopleList= JSON.parse(data);
    }
    return PeopleList[index];
  }

  public addPerson(person: Person): void {
    // get all people
    let PeopleList: Person[]=[];
    const data= localStorage.getItem((this.KEY))
    // push person to the array of people
    if (data){
      PeopleList= JSON.parse(data);
    }
    PeopleList.push(person)
    // update localstorage with the array contents serialized using JSON.stringify()
    localStorage.setItem(this.KEY, JSON.stringify((PeopleList)))
  }

  public deletePerson(index: number): void {
    // get all people
    let PeopleList: Person[]=[];
    const data= localStorage.getItem((this.KEY))
    if (data){
      PeopleList= JSON.parse(data);
    }
    // use splice() to remove person at [index] position
    PeopleList.splice(index,1)
    // update localstorage with the new values of people array
    localStorage.setItem(this.KEY, JSON.stringify((PeopleList)))
  }
}
