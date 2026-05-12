"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { assets } from "@/assets/assets";
import { Card, CardContent } from "@/components/ui/card";

export default function Description() {
  return (
    <motion.div
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center my-24 p-6 md:px-28"
    >
      <h2 className="text-3xl sm:text-4xl font-bold mb-2 bg-gradient-to-r from-orange-500 to-red-400 text-transparent bg-clip-text">
        Create AI Images
      </h2>
      <p className="text-muted-foreground mb-8">
        Turn your imagination into visuals
      </p>

      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardContent className="flex flex-col gap-5 md:gap-14 md:flex-row items-center p-6 md:p-10">
          <Image
            src={assets.sample_img_1}
            alt="AI generated artwork"
            className="w-80 xl:w-96 rounded-lg object-cover"
            width={384}
            height={384}
          />

          <div className="space-y-4">
            <h3 className="text-2xl md:text-3xl font-semibold max-w-lg">
              Turn Your Words into Art with the Power of AI
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Welcome to PixPrompt – your ultimate gateway to transforming
              imagination into visuals through the power of artificial
              intelligence.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              In a world where visuals speak louder than words, we believe
              creativity should be as simple as typing a sentence. PixPrompt is
              an advanced text-to-image generation platform that allows users to
              create unique, high-quality images just by describing them in
              natural language. Whether you are an artist, designer, educator,
              developer, marketer, or simply a curious explorer — our tool
              empowers you to bring your ideas to life without the need for
              complex software or artistic skills.
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
