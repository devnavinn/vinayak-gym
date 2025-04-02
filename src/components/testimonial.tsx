"use client";
import React from "react";
import Image from "next/image";
import { v4 as uuidv4 } from "uuid";
import Autoplay from "embla-carousel-autoplay";
import StarRating from "./star-rating";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { testmonialData, Testomonial } from "@/constant";

const Testimonial = () => {
  return (
    <section
      id="testimonial"
      className="w-full max-w-7xl mx-auto px-4 py-12 md:py-16 max-sm:overflow-hidden"
    >
      <div className="max-w-xl mx-auto">
        <h4 className="text-primary text-sm tracking-wide text-center font-bold ">
          TESTIMONIAL
        </h4>
        <h2 className="text-3xl md:text-4xl lg:text-5xl text-center font-semibold text-black my-5 leading-snug">
          What our customer say about us
        </h2>
      </div>
      <Carousel
        plugins={[
          Autoplay({
            delay: 2000,
          }),
        ]}
      >
        <CarouselPrevious />
        <CarouselContent>
          {testmonialData.map((item: Testomonial) => (
            <CarouselItem key={uuidv4()} className="basis-full md:basis-1/3">
              <Card {...item} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNext />
      </Carousel>
    </section>
  );
};

export default Testimonial;

const Card = ({ name, review, image, job }: Testomonial) => {
  return (
    <div className="flex flex-col  p-10 bg-secondaryBackground rounded-xl md:rounded-2xl lg:rounded-3xl">
      <StarRating starRating={5} />
      <p className="text-sm md:text-base text-gray-600 font-medium my-5 ">
        {review}
      </p>
      <div className="flex justify-between items-center">
        <div className="flex flex-row items-center space-x-2">
          <Image
            src={image}
            alt={name}
            width={50}
            height={50}
            className="rounded-full"
          />
          <div>
            <h2 className="text-xl  text-black font-semibold">{name}</h2>
            <p className="text-sm md:text-base text-gray-600 font-medium">
              {job}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
