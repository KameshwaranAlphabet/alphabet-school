
"use client";

import * as React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Quote, Loader2 } from "lucide-react";
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { Skeleton } from "@/components/ui/skeleton";

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export function CommunityVoicesCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  const firestore = useFirestore();
  const testimonialsQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'testimonials')) : null),
    [firestore]
  );
  const { data: testimonials, isLoading } = useCollection<Testimonial>(testimonialsQuery);

  if (isLoading) {
    return (
      <Card className="bg-primary/5 border-primary/10 shadow-lg">
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center">
            <Skeleton className="h-10 w-10 rounded-full mb-4" />
            <Skeleton className="h-4 w-3/4 mb-6" />
            <div className="flex items-center gap-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div>
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!testimonials || testimonials.length === 0) {
    return (
        <Card className="bg-primary/5 border-primary/10 shadow-lg">
            <CardContent className="p-6 text-center text-muted-foreground">
                No community voices to display at the moment.
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="bg-primary/5 border-primary/10 shadow-lg">
        <CardContent className="p-6">
             <Carousel
                plugins={[plugin.current]}
                className="w-full"
                onMouseEnter={plugin.current.stop}
                onMouseLeave={plugin.current.play}
                opts={{
                    loop: true,
                }}
                >
                <CarouselContent>
                    {testimonials.map((testimonial) => (
                    <CarouselItem key={testimonial.id}>
                        <div className="p-1">
                            <div className="flex flex-col items-center text-center">
                               <Quote className="w-10 h-10 text-accent mb-4" />
                               <p className="text-muted-foreground italic mb-6">
                                 "{testimonial.quote}"
                               </p>
                               <div className="flex items-center gap-4">
                                  <Image 
                                    src={testimonial.avatar} 
                                    alt={testimonial.name} 
                                    width={48} 
                                    height={48} 
                                    className="rounded-full border-2 border-accent"
                                    />
                                  <div>
                                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                  </div>
                               </div>
                            </div>
                        </div>
                    </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </CardContent>
    </Card>
  );
}
