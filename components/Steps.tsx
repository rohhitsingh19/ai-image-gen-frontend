"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { stepsData } from "@/assets/assets";
import { Card, CardContent } from "@/components/ui/card";

export default function Steps() {
  return (
    <motion.div
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center text-center my-20 sm:px-25 lg:px-20"
    >
      <h2 className="text-3xl sm:text-4xl font-bold mb-3">How it works</h2>
      <p className="text-lg mb-8 text-muted-foreground">
        Follow these simple steps to generate images.
      </p>

      <div className="space-y-4 w-full max-w-3xl px-4 sm:px-10">
        {stepsData.map((item, index) => (
          <Card
            key={index}
            className="hover:scale-[1.02] transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm"
          >
            <CardContent className="flex items-center gap-4 p-5">
              <Image
                width={40}
                height={40}
                src={item.icon}
                alt={item.title}
                className="flex-shrink-0"
              />
              <div className="text-left">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  );
}
