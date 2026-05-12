"use client";

import { useState, useEffect, useContext } from "react";
import { format } from "date-fns";
import { Download, ImageIcon } from "lucide-react";
import { AppContext, type AppContextValue } from "@/context/AppContext";
import { imageApi } from "@/lib/api";
import type { ImageItem } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Login from "@/components/Login";

export default function GalleryPage() {
  const { token, showLogin } = useContext(AppContext) as AppContextValue;
  const [allImages, setAllImages] = useState<ImageItem[]>([]);
  const [myImages, setMyImages] = useState<ImageItem[]>([]);
  const [isLoadingAll, setIsLoadingAll] = useState(true);
  const [isLoadingMy, setIsLoadingMy] = useState(true);

  useEffect(() => {
    const fetchAllImages = async () => {
      setIsLoadingAll(true);
      try {
        const { data } = await imageApi.getAllImages();
        if (data.success) {
          setAllImages(data.images);
        }
      } catch (error) {
        console.error("Failed to fetch all images", error);
      } finally {
        setIsLoadingAll(false);
      }
    };
    fetchAllImages();
  }, []);

  useEffect(() => {
    const fetchMyImages = async () => {
      if (!token) {
        setMyImages([]);
        setIsLoadingMy(false);
        return;
      }
      setIsLoadingMy(true);
      try {
        const { data } = await imageApi.getMyImages(token);
        if (data.success) {
          setMyImages(data.images);
        }
      } catch (error) {
        console.error("Failed to fetch my images", error);
      } finally {
        setIsLoadingMy(false);
      }
    };
    fetchMyImages();
  }, [token]);

  const handleDownload = async (imageUrl: string, prompt: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `pixprompt-${prompt.slice(0, 15).replace(/[^a-z0-9]/gi, "-")}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      window.open(imageUrl, "_blank");
    }
  };

  const ImageGrid = ({ images, isLoading }: { images: ImageItem[]; isLoading: boolean }) => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array(8).fill(null).map((_, i) => (
            <Card key={i} className="overflow-hidden border-border/50 bg-card/50">
              <CardContent className="p-0">
                <Skeleton className="w-full aspect-square" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      );
    }

    if (images.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <ImageIcon className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
          <h3 className="text-xl font-semibold mb-2">No images found</h3>
          <p className="text-muted-foreground">It looks like there are no images here yet.</p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((img) => (
          <Card key={img._id} className="group overflow-hidden border-border/50 bg-card/50 transition-all hover:scale-[1.02]">
            <CardContent className="p-0 relative">
              <div className="aspect-square relative overflow-hidden bg-muted">
                <img
                  src={img.url}
                  alt={img.prompt}
                  className="object-cover w-full h-full"
                  loading="lazy"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <button
                    onClick={() => handleDownload(img.url, img.prompt)}
                    className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-sm transition-colors text-white"
                    title="Download"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                  <p className="text-white text-sm font-medium line-clamp-3 mb-1">
                    "{img.prompt}"
                  </p>
                  <p className="text-white/70 text-xs">
                    {img.createdAt ? format(new Date(img.createdAt), "MMM d, yyyy") : ""}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex flex-col px-4 py-12 md:px-12 lg:px-24">
        <div className="space-y-2 mb-10 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold">
            Image{" "}
            <span className="bg-gradient-to-r from-orange-500 to-red-500 text-transparent bg-clip-text">
              Gallery
            </span>
          </h1>
          <p className="text-muted-foreground">
            Explore creations from the community or view your own generated images.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-8 w-full sm:w-auto grid grid-cols-2 sm:flex">
            <TabsTrigger value="all" className="sm:w-40">Community Images</TabsTrigger>
            <TabsTrigger value="my" className="sm:w-40">My Images</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="mt-0">
            <ImageGrid images={allImages} isLoading={isLoadingAll} />
          </TabsContent>
          
          <TabsContent value="my" className="mt-0">
            {!token ? (
              <div className="flex flex-col items-center justify-center py-20 text-center border rounded-xl bg-card/50 border-dashed">
                <ImageIcon className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-xl font-semibold mb-2">Login Required</h3>
                <p className="text-muted-foreground">Please log in to view your generated images.</p>
              </div>
            ) : (
              <ImageGrid images={myImages} isLoading={isLoadingMy} />
            )}
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
      {showLogin && <Login />}
    </div>
  );
}
