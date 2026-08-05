import React from "react";
import { DeviceView } from "../types";
import { Wifi, Battery, Signal } from "lucide-react";

interface DeviceFrameProps {
  deviceView: DeviceView;
  children: React.ReactNode;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({ deviceView, children }) => {
  if (deviceView === "web") {
    return <div className="w-full h-full min-h-screen bg-slate-950 text-slate-100">{children}</div>;
  }

  const isIos = deviceView === "ios";

  return (
    <div className="w-full min-h-screen bg-slate-950 py-6 px-2 flex justify-center items-start overflow-y-auto">
      <div
        className={`relative transition-all duration-300 shadow-2xl overflow-hidden border-8 border-slate-800 ${
          isIos ? "w-[390px] h-[820px] rounded-[50px] ring-4 ring-slate-700/50" : "w-[400px] h-[840px] rounded-[36px] ring-4 ring-green-900/30"
        } bg-slate-900 flex flex-col`}
      >
        {/* Notch / Camera Hole */}
        {isIos ? (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-50 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-slate-900 border border-slate-800"></div>
          </div>
        ) : (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-black rounded-full z-50 ring-1 ring-slate-800"></div>
        )}

        {/* Mobile Status Bar */}
        <div className="w-full h-8 bg-slate-900 text-slate-400 px-6 pt-1 flex items-center justify-between text-[11px] font-semibold shrink-0 z-40 select-none">
          <span>09:41</span>
          <div className="flex items-center space-x-1.5">
            <Signal className="w-3 h-3" />
            <Wifi className="w-3 h-3" />
            <Battery className="w-3 h-3" />
          </div>
        </div>

        {/* App Content viewport inside mobile shell */}
        <div className="flex-1 w-full overflow-y-auto overflow-x-hidden bg-slate-950 text-slate-100 flex flex-col">
          {children}
        </div>

        {/* Home Bar Indicator */}
        <div className="w-full h-5 bg-slate-900 shrink-0 flex items-center justify-center select-none z-40">
          <div className="w-32 h-1 bg-slate-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};
