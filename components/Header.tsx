"use client";

import { useContext } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { AppContext, type AppContextValue } from "@/context/AppContext";
import { assets } from "@/assets/assets";
import { Button } from "@/components/ui/button";

export default function Header() {
  const { user, setShowLogin } = useContext(AppContext) as AppContextValue;
  const router = useRouter();

  const onClickHandle = () => {
    if (user) {
      router.push("/result");
    } else {
      setShowLogin(true);
    }
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center text-center my-20 py-3"
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        transition={{ delay: 0.2, duration: 1 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-muted-foreground inline-flex text-center gap-2 bg-card px-6 py-1.5 rounded-full border border-border shadow-sm"
      >
        <p className="text-sm font-medium">Best text to image generator</p>
        <Sparkles className="h-4 w-4 text-orange-500" />
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0 }}
        transition={{ delay: 0.4, duration: 2 }}
        animate={{ opacity: 1 }}
        className="text-4xl max-w-[500px] sm:text-5xl sm:max-w-[600px] mx-auto mt-10 text-center font-bold tracking-tight"
      >
        Transform Text into{" "}
        <span className="bg-gradient-to-r from-orange-500 to-red-500 text-transparent bg-clip-text">
          Stunning Images
        </span>{" "}
        in Seconds.
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-xl mx-auto mt-5 text-muted-foreground text-lg"
      >
        Enter a prompt and watch your imagination come to life. Powered by
        advanced AI text-to-image generation.
      </motion.p>

      {/* CTA Button */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        transition={{
          default: { duration: 0.5 },
          opacity: { delay: 0.8, duration: 0.8 },
        }}
        animate={{ opacity: 1 }}
      >
        <Button
          onClick={onClickHandle}
          size="lg"
          className="mt-8 rounded-full px-10 py-6 text-lg gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg"
        >
          Get Started
          <Sparkles className="h-5 w-5" />
        </Button>
      </motion.div>

      {/* Sample Images */}
      <motion.div
        initial={{ opacity: 0 }}
        transition={{ delay: 1, duration: 2 }}
        animate={{ opacity: 1 }}
        className="flex flex-wrap justify-center mt-10 gap-3 py-2"
      >
        {Array(6)
          .fill("")
          .map((_, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="overflow-hidden rounded-lg"
            >
              <Image
                className="transition-all duration-300 cursor-pointer max-sm:w-10 object-cover"
                src={index % 2 === 0 ? assets.sample_img_2 : assets.sample_img_1}
                alt="AI generated sample"
                width={70}
                height={70}
              />
            </motion.div>
          ))}
      </motion.div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="mt-3 text-muted-foreground text-sm"
      >
        Type your imagination from PixPrompt.
      </motion.p>
    </motion.div>
  );
}
