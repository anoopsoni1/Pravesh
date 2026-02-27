import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent implements OnInit {
  currentSlide = 0;
  
  testimonials = [
    {
      name: 'Ankit Verma',
      role: 'Software Engineer @ Wipro',
      rating: 5,
      feedback: 'Excellent course content and supportive instructors. Got placed in just 2 months!',
      icon: 'fas fa-user'
    },
    {
      name: 'Neha Kapoor',
      role: 'Full Stack Developer @ Accenture',
      rating: 5,
      feedback: 'Best investment in my career. The practical approach helped me land my dream job.',
      icon: 'fas fa-user'
    },
    {
      name: 'Sanjay Kumar',
      role: 'Backend Developer @ Tech Mahindra',
      rating: 5,
      feedback: 'Amazing learning experience with real-world projects. Highly recommended!',
      icon: 'fas fa-user'
    },
    {
      name: 'Pooja Sharma',
      role: 'Frontend Developer @ HCL',
      rating: 5,
      feedback: 'The mentors are very knowledgeable and always ready to help. Great community!',
      icon: 'fas fa-user'
    },
    {
      name: 'Rajesh Patel',
      role: 'MERN Developer @ Cognizant',
      rating: 5,
      feedback: 'From zero coding knowledge to getting placed. This bootcamp changed my life!',
      icon: 'fas fa-user'
    },
    {
      name: 'Divya Reddy',
      role: 'Full Stack Developer @ Infosys',
      rating: 5,
      feedback: 'Comprehensive curriculum covering everything needed for industry. Worth every penny!',
      icon: 'fas fa-user'
    }
  ];

  ngOnInit() {
    this.startAutoSlide();
  }

  startAutoSlide() {
    setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.testimonials.length;
  }

  prevSlide() {
    this.currentSlide = this.currentSlide === 0 ? this.testimonials.length - 1 : this.currentSlide - 1;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }
}
