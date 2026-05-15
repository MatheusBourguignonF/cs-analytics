import Header from "@/components/header/page";
import SideBar from "@/components/sidebar/page";
import { Search } from "lucide-react";

export default function Home() {
  return (
    <div className=" bg-[#0F172A]">
      <Header />
      <main className="flex">
        <SideBar />
      </main>
    </div>
  );
}
