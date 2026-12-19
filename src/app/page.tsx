import Header from "@/components/layout/Header";
import Image from "next/image";
import Carousel from "@/components/ui/Carousel"; // تغییر
import { BANNERS } from "@/constants/banners"; // تغییر

export default function Home() {
  return (
    <div>
      
      <div className="mt-8">
          <Carousel slides={BANNERS} />
      </div>
     <div className="flex  justify-between gap-0.5 mt-4">
  <div className="bg-pink-200 p-8 rounded">1</div>
  <div className="bg-blue-200 p-8 rounded ">2</div>
  <div className="bg-green-200 p-8 rounded">3</div>
  <div className="bg-pink-200 p-8 rounded">4</div>
  <div className="bg-blue-200 p-8 rounded">5</div>
  <div className="bg-green-200 p-8 rounded">6</div>
  <div className="bg-green-200 p-8 rounded">7</div>
   <div className="bg-green-200 p-8 rounded">8</div>
</div>
    
    </div>
  );
}
