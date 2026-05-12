"use client";

import { useContext } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { AppContext, type AppContextValue } from "@/context/AppContext";
import { Button } from "@/components/ui/button";

export default function GenerateBtn() {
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
      className="pb-16 text-center"
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2 className="text-2xl md:text-3xl lg:text-4xl mt-4 font-bold py-6 md:py-16">
        See the magic, Try now
      </h2>

      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button
          onClick={onClickHandle}
          size="lg"
          className="rounded-full px-10 py-6 text-lg gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg transition-all duration-500"
        >
          Generate Images
          <Sparkles className="h-5 w-5" />
        </Button>
      </motion.div>
    </motion.div>
  );
}
