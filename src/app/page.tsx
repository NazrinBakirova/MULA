import Image from "next/image";
import MainPage from "./[locale]/page";
import { SongsGrid } from "../widges/songs-grid/ui/SongsGrid";


export default function Home() {
  return (
    <div>
      <MainPage />
      <SongsGrid />

    
    </div>
  );
}
