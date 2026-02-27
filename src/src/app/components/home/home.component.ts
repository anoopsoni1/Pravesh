import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  stats = [
    { icon: 'fas fa-users', value: 0, target: 5000, label: 'Students Trained', suffix: '+' },
    { icon: 'fas fa-briefcase', value: 0, target: 95, label: 'Placement Rate', suffix: '+' },
    { icon: 'fas fa-building', value: 0, target: 100, label: 'Partner Companies', suffix: '+' },
    { icon: 'fas fa-star', value: 4.8, target: 4.8, label: 'Average Rating', suffix: '/5' }
  ];

  featuredReview = {
    name: 'Priya Singh',
    role: 'Software Engineer @ Infosys',
    quote: 'The bootcamp gave me exactly the skills I needed. Within 2 months of completing the course, I landed my dream role at Infosys. Highly recommend!',
    rating: 5
  };

  homeReviews = [
    {
      name: 'Ankit Verma',
      role: 'Software Engineer @ Wipro',
      feedback: 'Excellent course content and supportive instructors. Got placed in just 2 months!'
    },
    {
      name: 'Neha Kapoor',
      role: 'Full Stack Developer @ Accenture',
      feedback: 'Best investment in my career. The practical approach helped me land my dream job.'
    },
    {
      name: 'Sanjay Kumar',
      role: 'Backend Developer @ Tech Mahindra',
      feedback: 'Amazing learning experience with real-world projects. Highly recommended!'
    },
    {
      name: 'Pooja Sharma',
      role: 'Frontend Developer @ HCL',
      feedback: 'The mentors are very knowledgeable and always ready to help. Great community!'
    },
    {
      name: 'Rajesh Patel',
      role: 'MERN Developer @ Cognizant',
      feedback: 'From zero coding knowledge to getting placed. This bootcamp changed my life!'
    },
    {
      name: 'Divya Reddy',
      role: 'Full Stack Developer @ Infosys',
      feedback: 'Comprehensive curriculum covering everything needed for industry. Worth every penny!'
    }
  ];

  videoTestimonials = [
    {
      title: 'Success Story - Rahul Verma',
      subtitle: 'From Non-Tech to Full Stack Developer at TCS'
    },
    {
      title: 'Career Transformation - Priya Singh',
      subtitle: 'How I Got Placed in 3 Months at Infosys'
    },
    {
      title: 'Student Journey - Amit Kumar',
      subtitle: 'My Experience Learning Full Stack Development'
    }
  ];

  featuredCourses = [
    {
      title: 'Full Stack Web Development',
      duration: '6 Months',
      difficulty: 'Beginner to Advanced',
      description: 'Master HTML, CSS, JavaScript, React, Node.js, MongoDB, and deployment',
      icon: 'fas fa-code'
    },
    {
      title: 'MERN Stack Development',
      duration: '4 Months',
      difficulty: 'Intermediate',
      description: 'Specialize in MongoDB, Express.js, React, and Node.js stack',
      icon: 'fas fa-layer-group'
    },
    {
      title: 'Frontend Development',
      duration: '3 Months',
      difficulty: 'Beginner',
      description: 'Learn HTML, CSS, JavaScript, React, and responsive design',
      icon: 'fas fa-palette'
    }
  ];

  reviewSlideIndex = 0;

  ngOnInit() {
    this.animateCounters();
    this.startReviewSlider();
  }

  goToReviewSlide(index: number) {
    this.reviewSlideIndex = index;
  }

  startReviewSlider() {
    setInterval(() => {
      this.reviewSlideIndex = (this.reviewSlideIndex + 1) % this.homeReviews.length;
    }, 5000);
  }

  animateCounters() {
    this.stats.forEach((stat, index) => {
      if (stat.target !== stat.value) {
        const duration = 2000;
        const increment = stat.target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.target) {
            stat.value = stat.target;
            clearInterval(timer);
          } else {
            stat.value = Math.ceil(current);
          }
        }, 16);
      }
    });
  }
}
