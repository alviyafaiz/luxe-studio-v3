import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class ServicesComponent implements OnInit {
ngOnInit(): void {
  throw new Error('Method not implemented.');
}


// salonServices = [
//     { name: 'Bridal Couture', price: '$299', icon: 'bi-gem', description: 'Complete bridal transformation including premium lashes and contouring.' },
//     { name: 'Red Carpet Glam', price: '$149', icon: 'bi-stars', description: 'Long-wear, high-definition makeup for galas, parties, and photography.' },
//     { name: 'Editorial Artistry', price: '$199', icon: 'bi-camera', description: 'Avant-garde or fashion-forward looks tailored for studio shoots.' },
//     { name: 'Evening Elegance', price: '$99', icon: 'bi-moon-stars', description: 'Soft, sophisticated looks perfect for dinner dates or social mixers.' },
//     { name: 'Mehendi/Haldi', price: '$120', icon: 'bi-flower1', description: 'Fresh, vibrant, and waterproof makeup for traditional ceremonies.' },
//     { name: 'Personal Masterclass', price: '$499', icon: 'bi-brush', description: 'One-on-one 4-hour session to master your own everyday glam.' }
//   ];
salonServices = [
  { 
    name: 'Bridal Couture', 
    price: '$299', 
    icon: 'bi-gem', 
    description: 'Complete bridal transformation including premium lashes and contouring.',
    img: 'https://images.unsplash.com/photo-1594465919760-441fe5908ab0?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    name: 'Red Carpet Glam', 
    price: '$149', 
    icon: 'bi-stars', 
    description: 'Long-wear, high-definition makeup for galas, parties, and photography.',
    img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800'
  },
  { 
    name: 'Editorial Artistry', 
    price: '$199', 
    icon: 'bi-camera', 
    description: 'Avant-garde or fashion-forward looks tailored for studio shoots.',
    img: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&q=80&w=800'
  },
  { 
    name: 'Evening Elegance', 
    price: '$99', 
    icon: 'bi-moon-stars', 
    description: 'Soft, sophisticated looks perfect for dinner dates or social mixers.',
    img: 'https://images.unsplash.com/photo-1503236123135-0835665176d5?auto=format&fit=crop&q=80&w=800'
  },
  { 
    name: 'Mehendi/Haldi', 
    price: '$120', 
    icon: 'bi-flower1', 
    description: 'Fresh, vibrant, and waterproof makeup for traditional ceremonies.',
    img: 'https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?auto=format&fit=crop&q=80&w=800'
  },
  { 
    name: 'Personal Masterclass', 
    price: '$499', 
    icon: 'bi-brush', 
    description: 'One-on-one 4-hour session to master your own everyday glam.',
    img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80&w=800'
  }
];
}
