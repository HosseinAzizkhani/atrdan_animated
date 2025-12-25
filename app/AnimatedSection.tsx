"use client";

import { AiFillExperiment } from "react-icons/ai";
import Image from "next/image";
import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const generatePositions = () => {
  const newPositions = [];
  for (let i = 0; i < 9; i++) {
    newPositions.push({
      top: Math.random() * 100 + '%',
      left: Math.random() * 100 + '%'
    });
  }
  return newPositions;
};

export default function AnimatedSection() {
  const positions = generatePositions();

  const pictures = [
    '/Picture 1.png',
    '/Picture 2.png',
    '/Picture 3.png',
    '/Picture 4.png',
    '/Picture 5.png',
    '/Picture 6.png',
    '/Picture 7.png',
    '/Picture 8.png',
    '/Picture 9.png'
  ];

  useEffect(() => {
    // Set initial states
    gsap.set('.left-text', { x: -100, opacity: 0 });
    gsap.set('.image-1, .image-2, .image-3, .pictures img', { x: 100, opacity: 0 });
    gsap.set('.image-2', { rotation: -30 });
    gsap.set('.image-1, .image-3', { rotation: -45 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.animated-section',
        start: 'top top',
        end: '+=700vh',
        pin: true,
        scrub: 2
      }
    });

    // Step 1: Fade in texts from left, images from right (at scroll 0-1)
    tl.to('.left-text', { x: 0, opacity: 1, duration: 2 }, 0);
    tl.to('.image-1, .image-2, .image-3, .pictures img', { x: 0, opacity: 1, duration: 2 }, 0);

    // Step 2: Circle reveal and bigger, 2.png zoom, 1 and 3 move to top of 3, pictures grow blur move away (at scroll 1-2)
    tl.to('.circle', { scale: 2, duration: 2 }, 1);
    tl.to('.image-2', { scale: 1.2, duration: 2 }, 1);
    tl.to('.image-1, .image-3', { y: -50, duration: 2 }, 1);

    const image3 = document.querySelector('.image-3');
    if (!image3) return;
    const image3Rect = image3.getBoundingClientRect();
    const centerX = image3Rect.left + image3Rect.width / 2;
    const centerY = image3Rect.top + image3Rect.height / 2;

    tl.to('.pictures img', {
      scale: 1.5,
      filter: 'blur(5px)',
      x: (i, target) => {
        const rect = target.getBoundingClientRect();
        const dx = rect.left + rect.width / 2 - centerX;
        return dx > 0 ? 200 : -200;
      },
      y: (i, target) => {
        const rect = target.getBoundingClientRect();
        const dy = rect.top + rect.height / 2 - centerY;
        return dy > 0 ? 200 : -200;
      },
      duration: 2
    }, 1);

    // Step 3: Circle smaller, 1,2,3 rotate to 0, pictures hide (at scroll 2-3)
    tl.to('.circle', { scale: 0.5, duration: 2 }, 3);
    tl.to('.image-1, .image-2, .image-3', { rotation: 0, duration: 2 }, 3);
    tl.to('.image-1', { y: -21, duration: 2 }, 3);
    tl.to('.pictures img', {
      opacity: 0,
      x: (i) => (i % 2 === 0 ? 300 : -300),
      duration: 2
    }, 3);
  }, []);

  return (
    <section className="animated-section h-full md:h-screen my-10">
      <div className="flex flex-row items-center justify-around h-full md:h-full ">
        <div className="left-text">
          <h1 className="text-base font-bold">کتابخانه ای از رایحه ها</h1>
          <p className="text-sm font-bold">
            سفری بی پایان در دنیای عطرها و اسانس ها
          </p>
          <p className="flex flex-row gap-3 mt-15">
            <span>
              <AiFillExperiment />
            </span>
            پیدا کردن عطر به سلقه کاربر
          </p>
          <p className="flex flex-row gap-3">
            <span>
              <AiFillExperiment />
            </span>
            پیدا کردن عطر به سلقه کاربر
          </p>
        </div>

        <div className="relative">
          <span className="circle absolute bg-red-300 w-80 h-80 rounded-full mt-30 "></span>
          <Image
            src="/2.png"
            alt="Hero Image"
            width={300}
            height={300}
            className="image-2 relative -rotate-30"
          />
          <div className="absolute top-0 left-12 h-auto w-50 ">
            <Image
              src="/1.png"
              alt="Hero Image"
              width={100}
              height={100}
              className="image-1 absolute top-21 left-0 z-20"
            />
            <Image
              src="/3.png"
              alt="Hero Image"
              width={100}
              height={100}
              className="image-3 absolute top-0 left-0 z-10"
            />
          </div>
          <div className="pictures">
            {pictures.map((src, index) => (
              <Image
                key={src}
                src={src}
                alt={`Picture ${index + 1}`}
                width={50}
                height={50}
                className="absolute z-30"
                style={positions[index] || {}}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
