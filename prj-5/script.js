/// <reference types='gsap' />
gsap.registerPlugin(ScrollTrigger);

const nav_moblie_btn = document.querySelector(".nav-bar");
let link_list = document.querySelector(".links-list");

nav_moblie_btn.addEventListener("click", () => {
  link_list.classList.toggle("active");
  if (link_list.classList.contains("active")) {
    nav_moblie_btn.textContent = "close";
  } else {
    nav_moblie_btn.textContent = "menu";
  }

  gsap.fromTo(
    ".links-list.active > *",
    {
      x: -300,
      opacity: 0,
    },
    {
      x: 0,
      opacity: 1,
      ease: "power1.out",
      duration: 1,
      stagger: {
        from: "start",
        each: 0.2,
      },
    },
  )
});

// Header Section

let tl = gsap.timeline();

tl.fromTo('header',{
    y:-200,
    opacity:0
  },{
    y:0,
    opacity:1,
    ease:"power1.out",
    duration:1
  })
  .fromTo(
    ".logo-container",
    {
      x: -200,
      opacity: 0,
    },
    {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: "power1.out",
      stagger: {
        from: "start",
        each: 0.4,
      },
    }
  )
  .from(".desktop-view>*",{
    x:-300,
     opacity: 0,
      ease: "power1.out",
      duration: 1,
      stagger: {
        from: "start",
        each: 0.2,
      }
  })
  .fromTo(
    "nav>div:nth-child(2)>.cta",
    {
      x: -200,
      opacity: 0,
    },
    {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: "power1.out",
      stagger: {
        from: "start",
        each: 0.4,
      }
    }
  )
  .fromTo(
    ".nav-bar",
    {
      x: 200,
      opacity: 0,
    },
    {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: "power1.out",
      stagger: {
        from: "start",
        each: 0.4,
      }
    }
  );

// Hero Section

tl.from('.hero',{
  x:200,
  opacity:0,
  duration:1,
  ease:"power2.out"
})
.from("section.hero > p:nth-child(1)",{
  x:-200,
  opacity:0,
  duration:1,
  ease:"power2.out"
})
.from("section.hero > h1",{
  x:-200,
  opacity:0,
  duration:1,
  ease:"power2.out"
})
.from("body > main > section.hero > p:nth-child(3)",{
  x:-200,
  opacity:0,
  duration:1,
  ease:"power2.out"
})
.from("section.hero > div:nth-child(4) button",{
  scale:0,
  opacity:0,
  duration:1,
  ease:"power2.out",
  stagger:{
    from:"start",
    each:0.4
  }
})
.from("body > main > section.hero > div:nth-child(5) > p",{
  y:20,
  opacity:0,
  duration:1,
  ease:"power2.out",
  stagger:{
    from:"start",
    each:0.4
  }
})

//About Section

.from('.about',{
  y:200,
  opacity:0,
})

.from("body > main > section.about > div.img-container",{
  x:400,
  opacity:0,
  duration:1,
  ease:"power2.out"
})
.from("body > main > section.about > div:nth-child(2) > h1",{
  x:400,
  opacity:0,
  duration:1,
  ease:"power2.out"
})
.from("body > main > section.about > div:nth-child(2) > p",{
  x:400,
  opacity:0,
  duration:1,
  ease:"power2.out"
})
.from("body > main > section.about > div:nth-child(2) > ul > li",{
  x:400,
  opacity:0,
  duration:1,
  ease:"power2.out",
  stagger:{
    from:"start",
    each:0.4
  }
})

// Feature Section (Scroll)

gsap.from(".feature",{
  opacity:0,
  ease:"power3.out",
  y:200,
  duration:1,
  scrollTrigger:{
    trigger:".feature",
    end:"bottom 95%",
    start:"top 100%",
  }
 })
gsap.from("body > main > section.feature > div > div.card",{
  y:200,
  opacity:0,
  duration:1,
  ease:"power3.out",
  scrollTrigger:{
    trigger:'.feature'
  },
  stagger:{
    from:"start",
    each:0.3
  }
})

// Showcase (Scroll)


 gsap.from(".show>div img",{
  opacity:0,
  ease:"power3.out",
  scale:0.5,
  duration:1,
  scrollTrigger:{
    trigger:".show",
    end:"bottom 90%",
    start:"top 80%",
  },
  stagger:{
    from:"start",
    each:0.3
  }
 })

 // Testimonials (Scroll)

 gsap.from(".testomonial div",{
  opacity:0,
  ease:"power3.out",
  x:200,
  duration:1,
  scrollTrigger:{
    trigger:".testomonial",
    end:"top 70%",
    start:"top 90%",
  },
  stagger:{
    from:"start",
    each:0.3
  }
 })

 // CTA (Scroll)

 gsap.from(".cta-sec",{
  x:200,
  opacity:0,
  duration:1,
  ease:"power4.out",

 })

 gsap.from(".cta-sec>*",{
  x:-200,
  opacity:0,
  duration:2,
  ease:"power4.out",
   scrollTrigger:{
    trigger:".cta-sec",
    end:"top 80%",
    start:"top 90%",
  },
  stagger:{
    from:"start",
    each:0.3
  }
 })

 // Footer (Scroll)

 gsap.from('footer>*',{
  x:-200,
  opacity:0,
  duration:1,
  ease:"power4.out",
  scrollTrigger:{
    trigger:"footer",
  },
  stagger:{
    from:"start",
    each:"0.4"
  }
 })

 gsap.from('footer>div:nth-child(2)>*',{
  y:200,
  opacity:0,
  duration:1,
  ease:"power4.out",
  scrollTrigger:{
    trigger:"footer",
  },
  stagger:{
    from:"start",
    each:"0.5"
  }
 })