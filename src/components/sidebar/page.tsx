import Link from "next/link";
import { User } from "lucide-react";
import { House } from "lucide-react";
import { HandFist } from "lucide-react";
import { ClipboardPaste } from "lucide-react";
import { Award } from "lucide-react";

export default function SideBar() {
  return (
    <aside className="flex flex-col justify-between bg-[#111827] w-56 h-[91.9vh] text-[#F8FAFC] border-r border-[#2B3648]">
      <section className="p-6">
        <div>
          <h3 className="text-[#94A3B8] font-bold text-[12px]">GENERAL</h3>
          <div className="flex flex-col text-[14px] mt-5">
            <Link
              className="flex items-center hover:bg-[#1E293B] p-1 rounded-[6] font"
              href={""}
            >
              <House className="w-4 h-4 ml-1 mr-2" />
              Home
            </Link>
            <Link
              className="flex items-center hover:bg-[#1E293B] p-1 rounded-[6]"
              href={""}
            >
              <User className="w-3.5 h-3.5 mr-2 ml-1 stroke-3" />
              Profile
            </Link>
          </div>
        </div>
        <div className="border-t border-[#2B3648] w-44 mt-5 mb-5"></div>
        <div>
          <h3 className="text-[#94A3B8] font-bold text-[12px]">CS2 INFO</h3>
          <div className="flex flex-col text-[14px] mt-5">
            <Link
              className="flex items-center hover:bg-[#1E293B] p-1 rounded-[6]"
              href={""}
            >
              <Award className="w-4 h-4 mr-2 ml-1" />
              Ranks
            </Link>
          </div>
        </div>
        <div className="border-t border-[#2B3648] w-44 mt-5 mb-5"></div>
        <div>
          <h3 className="text-[#94A3B8] font-bold text-[12px]">SUPPORT</h3>
          <div className="flex flex-col text-[14px] mt-5">
            <Link
              className="flex items-center hover:bg-[#1E293B] p-1 rounded-[6]"
              href={""}
            >
              <HandFist className="w-4 h-4 mr-2 ml-1 stroke-2" />
              Support Center
            </Link>
            <Link
              className="flex items-center hover:bg-[#1E293B] p-1 rounded-[6]"
              href={""}
            >
              <ClipboardPaste className="w-4 h-4 mr-2 ml-1" />
              Feature Requests
            </Link>
          </div>
        </div>
      </section>
      <section className="border-t border-[#2B3648] p-10">
        <div className="flex">
          <button className="flex-1 bg-[#3B82F6] hover:bg-[#2563EB] text-[#F8FAFC] font-bold py-2 px-10 rounded-[6]">
            Get Pro
          </button>
        </div>
      </section>
    </aside>
  );
}
