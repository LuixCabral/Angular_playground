import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Users {}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  constructor(private http: HttpClient) {}

  getUsers(username: string, password: string): void {
    if (!username || !password) {
      alert('Please enter both username and password.');
    }
    console.log('Fetching users...');
  }
}
