import { LogoIcon } from "../svg/logo/page";
import { SteamIcon } from "../svg/steam/page";

export default function Header() {
  return (
    <div className="bg-[#0F172A] w-full h-20 flex items-center justify-between">
        <div className="flex items-center ml-22 gap-2">
            <LogoIcon/>
            <h1 className="text-3xl text-[#F8FAFC] font-bold"><span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">CS</span>Analytics</h1>
        </div>
        <div>
            <button className="flex items-center justify-center gap-2  bg-[#1E293B] text-[#F8FAFC] w-55 h-9 mr-40 rounded-2xl font-bold hover:bg-[#334155]"> <SteamIcon></SteamIcon> Sign in with Steam</button>
        </div>
    </div>
  );
}