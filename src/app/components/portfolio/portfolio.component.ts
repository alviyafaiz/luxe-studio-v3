import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss'],
  imports: [CommonModule],
  standalone:true
})
export class PortfolioComponent {
  works = [
    { title: 'The Royal Bride', category: 'Bridal', img: 'https://images.unsplash.com/photo-1594465919760-441fe5908ab0?q=80&w=600' },
    { title: 'Vogue Editorial', category: 'Fashion', img: 'https://images.unsplash.com/photo-1481325545291-943f4eee1ad9?q=80&w=600' },
    { title: 'Golden Hour Glam', category: 'Event', img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=600' }
  ];
  // gallery = [
  //   { title: 'The Royal Bride', category: 'BRIDAL', url: 'https://images.unsplash.com/photo-1737515016894-5c2018383339?w=600&fit=crop' },
  //   { title: 'Golden Hour Glow', category: 'PARTY', url: 'https://images.unsplash.com/photo-1763192903272-5b02144771a7?w=600' },
  //   { title: 'Editorial Sharp', category: 'FASHION', url: 'https://images.unsplash.com/photo-1551392505-f4056032826e?w=600' },
  //   { title: 'Soft Minimalist', category: 'DAY LOOK', url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600' },
  //   { title: 'Classic Red Lip', category: 'VINTAGE', url: 'https://plus.unsplash.com/premium_photo-1701193526268-a3f60b739329?w=600' },
  //   { title: 'Dewy Finish', category: 'SKIN', url: 'https://images.unsplash.com/photo-1630084775816-7abb7383ded5?w=600' }
  // ];
  allGalleryItems = [
  { 
    title: 'The Golden Hour Bride', 
    category: 'Bridal', 
    url: 'https://images.unsplash.com/photo-1594465919760-441fe5908ab0?q=80&w=800' 
  },
  { 
    title: 'Editorial Vogue', 
    category: 'Editorial', 
    url: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=800' 
  },
  { 
    title: 'Crimson Velvet', 
    category: 'Fashion', 
    url: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=800' 
  },
  { 
    title: 'Minimalist Glow', 
    category: 'Beauty', 
    url: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800' 
  },
  { 
    title: 'Modern Henna Art', 
    category: 'Traditional', 
    url: 'https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?q=80&w=800' 
  },
  { 
    title: 'Midnight Glamour', 
    category: 'Event', 
    url: 'https://images.unsplash.com/photo-1503236123135-0835665176d5?q=80&w=800' 
  }
];
gallery = [...this.allGalleryItems];
activeFilter = 'ALL';
filterGallery(category: string) {
  this.activeFilter = category;
  
  if (category === 'ALL') {
    this.gallery = [...this.allGalleryItems];
  } else {
    this.gallery = this.allGalleryItems.filter(item => 
      item.category.toUpperCase() === category.toUpperCase()
    );
  }
}
}
